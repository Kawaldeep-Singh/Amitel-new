# Amitel website

Next.js, exported as plain HTML files for the Hostinger hosting. The enquiry form is sent by `public/api/lead.php`.

- `npm run dev`: work on the site at http://localhost:3000 (the form does not send email here).
- `npm run build`: makes the upload files in `build/`.
- `npm start`: shows the built site at http://localhost:3000 (needs PHP).

## Upload

1. Upload everything **inside** `build/public_html/` to `/domains/amitel.in/public_html/`.
2. First time, or when the mail login changes: upload `build/amitel-config.php` to `/domains/amitel.in/`, **outside** `public_html`. It holds the mail password, so do not share or commit it.

The mail login comes from `.env` (see `.env.example`).
