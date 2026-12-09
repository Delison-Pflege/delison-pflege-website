# DELISON website – deployment guide

| | Staging (test site) | Live site |
|---|---|---|
| Address | https://staging.delison-pflegedienst.de | https://www.delison-pflegedienst.de |
| Runs on | Netlify (Free plan) | Render: **Hobby** workspace ($0) + instance `0.5c-512mb` ($7/month), region **Frankfurt** |
| Who sees it | DELISON reviewers only (password) | Everyone |
| Search engines | Blocked (noindex + robots.txt) | Allowed |
| Placeholders, draft notes | Visible | Never |
| Deploy | `npx netlify-cli deploy --build --prod` | Automatic on every push to the repository's main branch |

The domain stays registered at IONOS (DELISON's account). Only DNS records change – see section 3.
The live setup is described in `render.yaml` (Render "Blueprint").

---

## 1. Staging on Netlify

One-time:

1. Create a free Netlify account (in your name – you hold the accounts).
2. In the project folder:
   ```bash
   npx netlify-cli login
   npx netlify-cli sites:create --name delison-staging
   ```
3. Netlify UI → the new site → **Site configuration → Environment variables**:
   - `NEXT_PUBLIC_SERVER_URL` = `https://staging.delison-pflegedienst.de`
   - `STAGING_PASSWORD` = a password for DELISON's reviewers (user name: `delison`)
   - Do **not** set `NEXT_PUBLIC_SITE_ENV`.
4. Netlify UI → **Domain management → Add a domain** → `staging.delison-pflegedienst.de`, then add the DNS record from section 3.

Each update:

```bash
npx netlify-cli deploy --build --prod
```

Costs on the Free plan: each `--prod` deploy uses 15 of the 300 monthly credits (≈ 20 deploys a month).
If the credits run out, Netlify pauses **all** sites on the account until next month – the live site
is not affected because it runs on Render.

Forms on staging: without SMTP settings the forms show an error message (nothing is lost, nothing
is sent). To test real sending, add the SMTP variables in the Netlify UI pointing to a test inbox.

---

## 2. Live site on Render

### 2.1 What Render needs

- **A Git repository.** Render deploys from GitHub, GitLab or Bitbucket. Put this folder in a
  **private** repository in your account (you hold the code). `node_modules`, `.next` and `.env*`
  are already in `.gitignore` – never commit `.env` files.
- **A Render account** in your name, with a payment method. Costs (Render pricing page,
  9 Dec 2026): workspace plan **Hobby = $0**, plus the instance `0.5c-512mb` = **$7/month**.
  - Keep the workspace on **Hobby**. Pro ($25/month + compute) only adds team features.
  - The instance type is what matters: `0.5c-512mb` never sleeps. Do **not** use the `free`
    instance – it sleeps after 15 minutes without visitors and the next visitor waits about a
    minute. In the dashboard, the service's *Instance Type* must not say "Free".
  - Hobby includes 2 custom domains (`www` + root – exactly what we need) and 5 GB traffic a
    month; extra traffic is billed. Watch it under *Billing → Usage*.
- **Data processing agreement:** accept Render's DPA (Data Processing Addendum, in Render's legal
  pages / workspace settings) before launch – the forms carry information that can hint at health
  matters (GDPR, brief section 10). Render is a US company; the server itself runs in Frankfurt.

### 2.2 Create the service (once)

1. Render dashboard → **New → Blueprint** → connect the repository.
2. Render reads `render.yaml` and shows the service `delison-web` (region Frankfurt). It asks for
   every secret marked `sync: false`: `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`,
   `MAIL_TO_REQUESTS`, `MAIL_TO_APPLICATIONS` (section 4). Keep a copy in your password manager.
3. Click **Apply**. Render builds and starts the site.

**The first build fails on purpose** as long as Impressum/Datenschutz data is missing: the log ends
with `Launch blocked – /impressum/ is missing required data …` and lists the fields. Fill them in
`src/content/site.ts`, push, and Render builds again. Don't remove the check to make a build pass.

The region cannot be changed later – if a service was ever created outside Frankfurt, delete it
and create it again from the Blueprint.

### 2.3 Each update

Push to the main branch – Render builds and switches over with no downtime. A failed build
leaves the previous version online. To go back to an earlier version: Render dashboard → the
service → **Events** → pick a successful deploy → **Rollback**.

### 2.4 Custom domain

Render dashboard → `delison-web` → **Settings → Custom Domains → Add** `www.delison-pflegedienst.de`.
Render adds `delison-pflegedienst.de` itself and redirects it to `www`. HTTPS certificates are
issued automatically once DNS (section 3) points to Render. The service also stays reachable at
its `….onrender.com` address; search engines are pointed to `www` by the canonical tags.

---

## 3. DNS at IONOS (DELISON's account → Domains & SSL → delison-pflegedienst.de → DNS)

Current state (checked 8 Dec 2026): nameservers at IONOS, **e-mail runs on Google Workspace**
(MX `smtp.google.com`), `@` points to an IONOS address, **`www` has no record**.

A day before switching, lower the TTL of the records you will change to 5–15 minutes.

| Type | Host | Value | When |
|---|---|---|---|
| CNAME | `staging` | `delison-staging.netlify.app` | Now (staging) |
| A | `@` | `216.24.57.1` (Render's load balancer – confirm in the Render dashboard) | Launch day (replace the existing A record) |
| AAAA | `@` | – | Launch day: **delete** any AAAA record (Render has no IPv6) |
| CNAME | `www` | the service's `….onrender.com` address from the Render dashboard | Launch day (new) |

**Do not touch** – otherwise DELISON's e-mail stops working:

- the **MX** record(s) (`smtp.google.com`)
- the **TXT** records: `v=spf1 include:_spf.google.com include:_spf-eu.ionos.com ~all` and the
  `google-site-verification=…` record
- any DKIM/DMARC records Google Workspace may have added

Switch off any IONOS "domain forwarding" for `@`/`www`, otherwise Render cannot verify the domain.

---

## 4. Form e-mails

The forms send plain-text e-mails through SMTP (`src/lib/mail.ts`, TLS enforced). DELISON's inbox is
Google Workspace, so requests arrive there in any case. Sending options:

- **IONOS mailbox** (if DELISON has one): `SMTP_HOST=smtp.ionos.de`, `SMTP_PORT=587`, user = full
  address, password = mailbox password.
- **Google Workspace**: SMTP via an app password or the Workspace SMTP relay – to be set up by
  DELISON's Workspace admin.

Either way, update `privacy.mailProvider` in `src/content/site.ts`, and DELISON should confirm the
data processing terms with Google Workspace (requests can hint at health information).

---

## 5. Backups and restore (brief section 10)

The site stores **no data**: forms are e-mailed, nothing is saved on the server. Everything needed
to rebuild it is:

1. the code (the Git repository – plus a dated copy outside GitHub),
2. the environment variables (copy in your password manager),
3. `render.yaml` (in the repository).

**Restore = new Render Blueprint from the repository + the variables + DNS (section 3)**, about
15 minutes. Test this once before launch (e.g. a second Blueprint on a test name, then delete it)
and note the date – the brief asks for a tested restore.

Fallback: `deploy/` still contains a complete kit for a German VPS (IONOS, Caddy, systemd) if the
site ever has to move off Render.

---

## 6. Launch checklist

- [ ] All missing items in the yellow box on `/impressum/` and `/datenschutz/` (staging) filled in
- [ ] Impressum and Datenschutz checked by a legal professional
- [ ] `privacy.hostingProvider` = e.g. `Render Services, Inc., Serverstandort Frankfurt am Main` (confirm with the legal review)
- [ ] `privacy.mailProvider` set (section 4)
- [ ] Render DPA accepted; Google Workspace data processing terms confirmed
- [ ] Office hours, team names, vector logo, photos with usage rights
- [ ] Phase 3 acceptance test on Android, iOS, Chrome, Safari, Edge, Firefox (brief section 12)
- [ ] Restore test done (section 5)
- [ ] Written go-ahead from DELISON (brief section 12)
- [ ] DNS switched (section 3), HTTPS works on `www` and `@`, `@` redirects to `www`
- [ ] Test request + test application arrive in the right inbox
- [ ] Google Search Console set up with `https://www.delison-pflegedienst.de/sitemap.xml`
