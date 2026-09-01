# Park Hospitals Website

A responsive multi-page hospital website inspired by the Park Hospitals design system. The project includes desktop and mobile layouts, hospital and doctor discovery, appointment scheduling, patient enquiry forms, international-patient services, dedicated healthcare landing pages, and a modern homepage banner slider.

## Live website

[https://park-hospitals-care.jhashiv5.chatgpt.site](https://park-hospitals-care.jhashiv5.chatgpt.site)

## Main features

- Responsive desktop, tablet, and mobile layouts
- Sticky navigation with a mobile hamburger menu
- Automatic homepage hero slider with responsive artwork
- Hospital network and speciality sections
- Doctor cards and appointment time-slot controls
- Contact page with regional hospital filtering
- International-patient consultation page
- Patient testimonials, health articles, news, FAQs, and trust statistics
- Server-side enquiry endpoint powered by Nodemailer
- Form validation and submission feedback
- Dedicated landing pages for all important navigation destinations
- Consistent Park Hospitals blue, cyan, coral, and white theme

## Routes

| Route | Description |
| --- | --- |
| `/` | Main homepage |
| `/appointment` | Doctor appointment and time-slot selection |
| `/contact` | Hospital locations and contact enquiry form |
| `/international-patient` | International-patient services and consultation form |
| `/panipat/park-hospital-panipat` | Park Hospital Panipat landing page |
| `/about-us` | Park Hospitals overview |
| `/find-a-doctor` | Doctor discovery landing page |
| `/locations` | Hospital network and locations |
| `/specialities` | Centres of excellence and specialities |
| `/health-tips` | Health advice and educational content |
| `/health-packages` | Preventive health-check packages |
| `/second-opinion` | Medical second-opinion service |
| `/blog` | Health articles and hospital insights |
| `/career` | Healthcare career opportunities |
| `/key-procedures` | Advanced medical procedures |
| `/diseases` | Conditions treated across Park Hospitals |
| `/patient-testimonials` | Patient recovery stories |
| `/api/enquiry` | Contact and consultation email endpoint |

## Technology

- React 19 and TypeScript
- Vinext / Next.js-compatible App Router
- Vite
- Cloudflare Workers and Wrangler
- Lucide React icons
- Nodemailer
- OpenAI Sites hosting

## Requirements

- Node.js 22.13 or newer
- npm
- An SMTP account for enquiry emails

## Local development

```bash
git clone https://github.com/SHIV167/PARK_HOSPITAL.git
cd PARK_HOSPITAL
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Email configuration

Create a local `.env` file:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=website@example.com
SMTP_PASS=your_smtp_password
SMTP_FROM="Park Hospitals Website <website@example.com>"
ENQUIRY_TO=info@parkhospital.in
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `SMTP_HOST` | Yes | SMTP server hostname |
| `SMTP_PORT` | Yes | SMTP port, normally `587` or `465` |
| `SMTP_SECURE` | Yes | Use `true` for port 465; otherwise `false` |
| `SMTP_USER` | Yes | SMTP username |
| `SMTP_PASS` | Yes | SMTP password or application password |
| `SMTP_FROM` | No | Sender address; defaults to `SMTP_USER` |
| `ENQUIRY_TO` | No | Recipient; defaults to `info@parkhospital.in` |

Never commit SMTP passwords, `.env` files, API keys, or other secrets.

## Enquiry email flow

The Contact and International Patient forms submit JSON to `/api/enquiry`. The endpoint validates and sanitizes the request, creates a structured HTML email, sends it through the configured SMTP account, and returns a success or error message. If SMTP is missing, the interface displays the hospital helpline instead of failing silently.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run start` | Run the built Worker with Wrangler |
| `npm run lint` | Check code with Oxlint |
| `npm run format` | Format supported files with Oxfmt |

## Project structure

```text
app/
├── [slug]/page.tsx                       # Shared landing-page system
├── api/enquiry/route.ts                  # Nodemailer endpoint
├── appointment/page.tsx                  # Appointment scheduling
├── contact/page.tsx                      # Contact and locations
├── international-patient/page.tsx        # International patient services
├── panipat/park-hospital-panipat/page.tsx
├── globals.css                           # Responsive design system
├── layout.tsx                            # Metadata and document layout
└── page.tsx                              # Homepage
public/                                   # Static assets
.openai/hosting.json                      # Sites configuration
package.json                              # Scripts and dependencies
```

## Production build

```bash
npm run build
```

The output is generated in `dist/` with a Cloudflare-compatible server entry point and static assets.

## Deployment

The production website is hosted with OpenAI Sites. Deployments use a validated Git commit and packaged Vinext build. On another provider, configure SMTP values as protected secrets, confirm server-runtime compatibility with Nodemailer, and run `npm run build`.

## Responsive design

The site includes large-screen navigation, tablet card layouts, horizontal sliders, mobile hamburger navigation, mobile-specific homepage artwork, single-column mobile forms, readable typography, and touch-friendly controls.

## Image sources

This implementation references Park Hospitals imagery through public URLs supplied for the project. For stable production use, move authorized assets into `public/` or an approved CDN and update their paths.

## Troubleshooting

### Enquiry email does not send

- Confirm all required SMTP variables are configured.
- Use an application password if the provider requires two-factor authentication.
- Verify that the provider allows SMTP from the deployment environment.
- Ensure `SMTP_SECURE` matches the selected port.

### Remote images do not load

- Confirm each source URL is publicly accessible.
- Check whether the source blocks image hotlinking.
- Store approved images locally in `public/` for production.

### Build problems

```bash
npm install
npm run build
```

Use the Node.js version declared in `package.json`.

## Repository

[https://github.com/SHIV167/PARK_HOSPITAL](https://github.com/SHIV167/PARK_HOSPITAL)

## License and usage

Confirm permission for all brand names, logos, copy, photographs, and third-party assets before commercial or public use.
