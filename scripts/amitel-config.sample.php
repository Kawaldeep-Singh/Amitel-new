<?php
/*
 * Mail login for the website form (public_html/api/lead.php).
 * On the server this file is named amitel-config.php and sits in /domains/amitel.in/, NOT inside public_html.
 * Never put real values in this sample: it is pushed to GitHub.
 */
return [
    'SMTP_HOST' => 'smtp.gmail.com',
    'SMTP_PORT' => 465,              // 465 (SSL) or 587 (STARTTLS)
    'SMTP_USER' => '',               // the Gmail address
    'SMTP_PASS' => '',               // its 16-letter App Password
    'LEAD_FROM_EMAIL' => '',         // optional; empty = Amitel Website <SMTP_USER>
    'LEAD_TO_EMAIL' => '',           // where enquiries arrive; several: separate with commas
];
