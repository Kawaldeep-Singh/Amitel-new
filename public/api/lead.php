<?php
/*
 * Receives the website enquiry form (src/lib/submitLead.ts) and sends it by email.
 * The mail login is read from amitel-config.php, one level above public_html, so it can never be opened in a browser.
 */
declare(strict_types=1);

ini_set('display_errors', '0');
date_default_timezone_set('Asia/Kolkata');

const CONFIG_FILE = 'amitel-config.php';
const MAX_BODY = 20000;
const WINDOW_SECONDS = 600;
const MAX_REQUESTS = 5;
/* TOO_MANY must stay the same as leadApiCopy.tooMany in src/data/home.ts: the form compares it to choose its message. */
const TOO_MANY = 'Too many requests. Please try again later.';
const INVALID_REQUEST = 'Invalid request body.';
const INVALID_FIELDS = 'Please check the form fields and try again.';
const EMAIL_FAILURE = 'The email service could not accept the enquiry.';
const TITLE = 'New Amitel website enquiry';

function respond(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    echo json_encode($body, JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $status, string $error, array $extra = []): never
{
    respond($status, ['ok' => false, 'error' => $error] + $extra);
}

/** Text of one field without control characters (line breaks stay only in the message), or null when it is not text. */
function field(array $data, string $key, bool $multiline = false): ?string
{
    $value = $data[$key] ?? '';
    if (!is_string($value) || preg_match('//u', $value) !== 1) return null;
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = $multiline ? preg_replace('/[^\P{Cc}\n\t]/u', '', $value) : preg_replace('/[\p{Cc}\s]+/u', ' ', $value);
    return trim((string) $value);
}

function length(string $value): int
{
    return (int) preg_match_all('/./us', $value);
}

/** Counts complete enquiries per visitor in a small temp file. A problem with the file never blocks an enquiry. */
function allowed(string $ip): bool
{
    $file = sys_get_temp_dir() . '/amitel-lead-' . hash('sha256', __DIR__ . $ip);
    $handle = @fopen($file, 'c+');
    if (!$handle) return true;
    flock($handle, LOCK_EX);
    $now = time();
    $times = array_filter(array_map('intval', explode(',', (string) stream_get_contents($handle))), fn (int $time): bool => $time > $now - WINDOW_SECONDS);
    $ok = count($times) < MAX_REQUESTS;
    if ($ok) {
        $times[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, implode(',', $times));
    }
    fclose($handle);
    return $ok;
}

/** Minimal SMTP client: always encrypted (465 SSL, any other port STARTTLS), certificate checked. Throws when anything is refused. */
function smtpSend(array $config, string $from, array $to, string $message): void
{
    $host = $config['SMTP_HOST'];
    $port = (int) ($config['SMTP_PORT'] ?? 465);
    $socket = @stream_socket_client(($port === 465 ? 'ssl://' : 'tcp://') . "$host:$port", $code, $reason, 15, STREAM_CLIENT_CONNECT, stream_context_create(['ssl' => ['peer_name' => $host]]));
    if (!$socket) throw new RuntimeException("cannot connect to $host:$port ($reason)");
    stream_set_timeout($socket, 20);

    $expect = function (string $step, int $wanted) use ($socket): void {
        do {
            $line = fgets($socket, 2048);
            if ($line === false) throw new RuntimeException("no answer at $step");
        } while (isset($line[3]) && $line[3] === '-');
        if ((int) $line !== $wanted) throw new RuntimeException("$step refused: " . trim($line));
    };
    $send = function (string $step, string $line, int $wanted) use ($socket, $expect): void {
        fwrite($socket, $line . "\r\n");
        $expect($step, $wanted);
    };

    try {
        $expect('greeting', 220);
        $send('EHLO', 'EHLO amitel.in', 250);
        if ($port !== 465) {
            $send('STARTTLS', 'STARTTLS', 220);
            if (stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT) !== true) throw new RuntimeException('encryption failed');
            $send('EHLO', 'EHLO amitel.in', 250);
        }
        $send('login', 'AUTH LOGIN', 334);
        $send('login user', base64_encode($config['SMTP_USER']), 334);
        $send('login password', base64_encode($config['SMTP_PASS']), 235);
        $send('sender', "MAIL FROM:<$from>", 250);
        foreach ($to as $address) $send('recipient', "RCPT TO:<$address>", 250);
        $send('DATA', 'DATA', 354);
        /* Every body line is base64 and every header starts with its name, so no line can be a lone dot. */
        $send('message', $message . "\r\n.", 250);
        @fwrite($socket, "QUIT\r\n");
    } finally {
        fclose($socket);
    }
}

function encodeHeader(string $value): string
{
    if (preg_match('/^[\x20-\x7e]{0,60}$/', $value) === 1 && !str_contains($value, '=?')) return $value;
    preg_match_all('/.{1,14}/us', $value, $parts);
    return implode("\r\n ", array_map(fn (string $part): string => '=?UTF-8?B?' . base64_encode($part) . '?=', $parts[0]));
}

function part(string $headers, string $content): string
{
    return "$headers\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($content), 76, "\r\n");
}

/** The enquiry email: logo, heading and one plain table. Mail apps ignore most modern CSS, so it uses tables with inline styles. */
function buildMessage(array $lead, string $fromHeader, array $to): string
{
    $red = '#dc1620'; $ink = '#1a2433'; $muted = '#5b6b82'; $line = '#dfe5ec';
    $font = 'font-family:Arial,Helvetica,sans-serif;';
    $e = fn (string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $phone = '+91 ' . substr($lead['phone'], 0, 5) . ' ' . substr($lead['phone'], 5);
    $subject = TITLE . ' from ' . $lead['name'];

    $rows = [
        ['Name', $lead['name'], ''],
        ['Phone', $phone, 'tel:+91' . $lead['phone']],
        ['Email', $lead['email'], 'mailto:' . $lead['email']],
        ['Company', $lead['company'], ''],
        ['City', $lead['city'], ''],
        ['Pincode', $lead['pincode'] !== '' ? $lead['pincode'] : 'Not provided', ''],
        ['Service', $lead['product'], ''],
        ['Message', $lead['message'] !== '' ? $lead['message'] : 'Not provided', ''],
        ['Received', date('j M Y, g:i a') . ' IST', ''],
    ];

    $text = TITLE . "\n\n";
    $rowsHtml = '';
    foreach ($rows as $index => [$label, $value, $href]) {
        $text .= "$label: $value\n";
        $border = $index < count($rows) - 1 ? "border-bottom:1px solid $line;" : '';
        $shown = str_replace("\n", '<br>', $e($value));
        if ($href !== '') $shown = '<a href="' . $e($href) . "\" style=\"color:$red;text-decoration:none;\">$shown</a>";
        $rowsHtml .= "<tr><td width=\"76\" valign=\"top\" bgcolor=\"#f7f9fb\" style=\"{$font}padding:12px 16px;{$border}border-right:1px solid $line;color:$muted;font-size:14px;line-height:21px;\">$label</td><td valign=\"top\" style=\"{$font}padding:12px 16px;{$border}color:$ink;font-size:15px;line-height:21px;word-break:break-word;\">$shown</td></tr>";
    }

    $title = TITLE;
    $preview = $e("{$lead['product']} | {$lead['company']}, {$lead['city']} | $phone");
    $html = <<<HTML
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>{$e($subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;">$preview</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:28px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td style="padding:0 0 20px;"><img src="cid:amitel-logo" width="132" alt="Amitel" style="{$font}display:block;width:132px;height:auto;border:0;color:$ink;font-size:22px;font-weight:700;"></td></tr>
<tr><td style="{$font}padding:0 0 6px;color:$ink;font-size:20px;line-height:28px;font-weight:700;">$title</td></tr>
<tr><td style="{$font}padding:0 0 20px;color:$muted;font-size:15px;line-height:23px;">{$e($lead['name'])} has sent an enquiry for {$e($lead['product'])}. Reply to this email to answer directly.</td></tr>
<tr><td><table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid $line;border-top:3px solid $red;">$rowsHtml</table></td></tr>
</table>
</td></tr></table>
</body>
</html>
HTML;

    $related = 'rel-' . bin2hex(random_bytes(12));
    $alternative = 'alt-' . bin2hex(random_bytes(12));
    $headers = [
        "From: $fromHeader",
        'To: ' . implode(', ', $to),
        "Reply-To: {$lead['email']}",
        'Subject: ' . encodeHeader($subject),
        'Date: ' . date('r'),
        'Message-ID: <' . bin2hex(random_bytes(16)) . '@amitel.in>',
        'MIME-Version: 1.0',
        "Content-Type: multipart/related; type=\"multipart/alternative\"; boundary=\"$related\"",
    ];
    $body = "--$related\r\nContent-Type: multipart/alternative; boundary=\"$alternative\"\r\n\r\n"
        . "--$alternative\r\n" . part('Content-Type: text/plain; charset=utf-8', $text)
        . "--$alternative\r\n" . part('Content-Type: text/html; charset=utf-8', $html)
        . "--$alternative--\r\n";
    $logo = @file_get_contents(__DIR__ . '/email-logo.png');
    if ($logo !== false) $body .= "--$related\r\n" . part("Content-Type: image/png; name=\"amitel-logo.png\"\r\nContent-ID: <amitel-logo>\r\nContent-Disposition: inline; filename=\"amitel-logo.png\"", $logo);
    return implode("\r\n", $headers) . "\r\n\r\n$body--$related--";
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, INVALID_REQUEST);
}
$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
$data = strlen($raw) <= MAX_BODY ? json_decode($raw, true) : null;
if (!is_array($data)) fail(400, INVALID_REQUEST);

$lead = [];
$errors = [];
/* Shortest and longest length, the same limits as the form. */
foreach (['name' => [2, 100], 'phone' => [10, 10], 'email' => [3, 200], 'company' => [1, 150], 'city' => [1, 100], 'pincode' => [0, 10], 'product' => [1, 100], 'message' => [0, 2000], 'website' => [0, 0]] as $key => [$min, $max]) {
    $value = field($data, $key, $key === 'message');
    if ($value === null || length($value) < $min || length($value) > $max) $errors[$key] = ['Invalid value.'];
    $lead[$key] = $value ?? '';
}
if (preg_match('/^[6-9]\d{9}$/D', $lead['phone']) !== 1) $errors['phone'] = ['Enter a valid 10-digit Indian phone number.'];
if (filter_var($lead['email'], FILTER_VALIDATE_EMAIL) === false) $errors['email'] = ['Invalid email address.'];
if ($errors) fail(400, INVALID_FIELDS, ['fields' => $errors]);

/* Behind Hostinger's CDN the visitor's address is the first one in X-Forwarded-For. */
$forwarded = trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '')[0]);
if (!allowed($forwarded !== '' ? $forwarded : ($_SERVER['REMOTE_ADDR'] ?? 'unknown'))) fail(429, TOO_MANY);

try {
    $file = dirname(__DIR__, 2) . '/' . CONFIG_FILE;
    $config = is_readable($file) ? require $file : null;
    if (!is_array($config)) throw new RuntimeException(CONFIG_FILE . ' is missing or not readable (it belongs one level above public_html)');
    foreach (['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'LEAD_TO_EMAIL'] as $key) {
        if (trim((string) ($config[$key] ?? '')) === '') throw new RuntimeException("$key is empty in " . CONFIG_FILE);
    }
    $to = array_values(array_filter(array_map('trim', explode(',', $config['LEAD_TO_EMAIL']))));
    $fromHeader = trim((string) ($config['LEAD_FROM_EMAIL'] ?? '')) ?: "Amitel Website <{$config['SMTP_USER']}>";
    $from = preg_match('/<([^<>\s]+)>/', $fromHeader, $match) === 1 ? $match[1] : $fromHeader;
    foreach ([$from, ...$to] as $address) {
        if (filter_var($address, FILTER_VALIDATE_EMAIL) === false) throw new RuntimeException('an email address in ' . CONFIG_FILE . ' is not valid');
    }
    smtpSend($config, $from, $to, buildMessage($lead, str_replace(["\r", "\n"], '', $fromHeader), $to));
} catch (Throwable $error) {
    /* Never shown to the visitor and never contains the password; see the PHP error log in hPanel. */
    error_log('Amitel lead email failed: ' . $error->getMessage());
    fail(502, EMAIL_FAILURE);
}
respond(200, ['ok' => true]);
