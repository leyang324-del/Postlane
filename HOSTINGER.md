# Deploy Postlane on Hostinger

Postlane is a **Next.js** app. Deploy it as a **Node.js Web App**, not as WordPress.

## Requirements

- Hostinger plan with **Node.js / Web Apps** (usually Unlimited/Business or Cloud)
- GitHub connected in Hostinger
- Node **20+**

## 1. Put this code on GitHub

Create a GitHub repository (example name: `postlane`), then push the project there.

If the repo is empty:

```bash
git remote add github https://github.com/YOUR_USERNAME/postlane.git
git push -u github main
```

## 2. Create the Web App in hPanel

1. Open **Hostinger hPanel**
2. Go to **Websites** → **Add website** / **Web Apps** / **Node.js**
3. Choose **Import from GitHub**
4. Select the `postlane` repository and branch `main`

## 3. Build settings

Use these values:

| Field | Value |
|-------|--------|
| Application type | `next` / Next.js |
| Node.js version | `22` (preferred) or `20` |
| Build script | `build` |
| Output directory | `.next` |
| Entry file | leave empty (ignored for Next.js) |

`npm run build` uses `next build --webpack` so Hostinger sandboxes that block Turbopack worker TCP still succeed.

Hostinger applies `output: "standalone"` automatically.

## 4. Domain

Attach your domain or subdomain, for example:

- `https://yourdomain.com` → Postlane
- or `https://app.yourdomain.com` → Postlane (keep WordPress on the main domain if you want)

## 5. Deploy

Click **Deploy**. Wait for the build to finish. Open the domain.

If the build fails, open the deployment logs and check:

- Node version is 20+
- Build script is `build`
- Output directory is `.next`
- Plan supports Node.js apps

## WordPress note

WordPress can stay on another domain/subdomain for blog/marketing pages.  
Do **not** install Postlane inside WordPress.
