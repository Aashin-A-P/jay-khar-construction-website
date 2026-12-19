# Jay-Khar Construction

The public website for Jay-Khar Construction Pvt. Ltd. It is a single-page Next.js site with a project slideshow and gallery, services, careers, and contact information. React and TypeScript power the page and forms, and Nodemailer handles email delivery over SMTP.

## Run locally

Use Node.js 24 and npm, the versions used for local verification. From the repository root:

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site and WhatsApp links work without environment variables. To check the production build locally, stop the development server and run:

```sh
npm run build
npm start
```

## Contact and careers

| Action | What happens |
| --- | --- |
| Send on WhatsApp | Opens a draft with the visitor's project details for **+91 94433 70985**. The visitor sends the message from WhatsApp. |
| Send by email | Posts the quote form to `/api/contact`, which sends a formatted enquiry to the configured inbox. |
| Send Your Resume | Opens the business WhatsApp chat so the applicant can attach their resume. |
| Upload your resume | Posts the application to `/api/careers`. The upload form accepts PDF, DOC, and DOCX files up to 4 MB and emails the file as an attachment. |

The app does not retain enquiries or resumes in a database. Email submissions require SMTP. When delivery is disabled or fails, the relevant form shows an error.

## Configure SMTP

Copy [`.env.local.example`](.env.local.example) to `.env.local` and fill in your SMTP provider's settings. Restart the development server after changing them.

```powershell
Copy-Item .env.local.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `MAIL_ENABLED` | Set to `true` to enable email delivery. The example defaults to `false`. |
| `MAIL_TO` | Inbox that receives enquiries and applications. |
| `MAIL_FROM` | Sender address authorised by your SMTP provider. |
| `SMTP_HOST`, `SMTP_PORT` | Provider's server and port. The port defaults to `587` when omitted. |
| `SMTP_SECURE` | Use `ssl` for implicit TLS, typically on port `465`. For STARTTLS, use the provider's submission port, typically `587`, and the example's `tls` setting. |
| `SMTP_USERNAME`, `SMTP_PASSWORD` | Credentials for the sender account. |
| `SMTP_TIMEOUT` | SMTP connection timeout in seconds. Defaults to `20` when omitted. |

Keep SMTP credentials in `.env.local` for local development and in the hosting platform's environment variables for deployment. Commit only the example file.

## Repository layout

| Path | Contents |
| --- | --- |
| [`src/app`](src/app) | Page, metadata, and API routes |
| [`src/components/sections`](src/components/sections) | Homepage content, including the hero, projects, careers, and contact |
| [`src/components/forms`](src/components/forms) | Quote and resume forms |
| [`src/components/site`](src/components/site) | Navigation, footer, slideshow, photo viewer, and other page interactions |
| [`src/styles`](src/styles) | Global and homepage CSS |
| [`src/server`](src/server) | SMTP mailer and server-side form validation |
| [`public`](public) | Favicons and static files |

Older page links such as `/projects` and `/careers` redirect to the corresponding homepage sections through [`next.config.mjs`](next.config.mjs).

## Deploy on Vercel

1. Import the GitHub repository into Vercel. Keep the project root at the repository root and use the Next.js framework preset.
2. Confirm the Node.js version and set the SMTP variables for the environments that should send mail. Use a test inbox for preview deployments if you enable email there.
3. Verify the preview. When the Git integration is connected, pushes to the configured production branch trigger production deployments.

### Before publishing

- Replace sample gallery and hero images with approved project images. Confirm project details, company figures, vacancies, and contact information.
- Check mobile navigation, the project slideshow and gallery, and the call and WhatsApp shortcuts.
- Send an enquiry and a resume from the deployed site and confirm both reach the intended inbox, with the resume attached.
