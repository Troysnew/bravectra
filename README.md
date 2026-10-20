# bravectra.com

Website for Bravectra, a business and technology transformation consultancy.
Static HTML, CSS and JavaScript hosted on GitHub Pages. No build step and no dependencies.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page: hero, expertise, selected work, approach, about, contact |
| `styles.css`, `main.js` | Site styles and behavior (mobile menu, contact form) |
| `privacy.html`, `thanks.html`, `404.html` | Supporting pages |
| `brand/` | Brand guide page (hidden from search) with logo downloads, colors, type and usage rules |
| `assets/brand/` | Vector logo masters (SVG) and transparent PNG exports in `png/` |
| `assets/img/` | Social sharing image, app icons, structured-data logo |
| `CNAME` | Custom domain for GitHub Pages (`bravectra.com`) |
| `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.ico` | Search and browser metadata |

## Editing

Open `index.html` in any editor and change the text directly. Push to `main` and GitHub Pages republishes within a minute or two.
To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co), which emails each inquiry to hello@bravectra.com.
The first submission sends a one-time confirmation email to that address; click the link in it to activate the form.
Email forwarding for hello@bravectra.com must be working first. If the form ever fails, the page tells visitors to email hello@bravectra.com directly.

## Fonts

Cormorant Garamond (headlines) and Manrope (body), both SIL Open Font License, served by Google Fonts.
The wordmark is drawn from Cinzel (SIL OFL) and stored as outlines in the SVGs.

## Go-live checklist

1. GitHub repo: Settings > Pages. Under "Build and deployment", deploy from the `main` branch, `/ (root)` folder.
2. Same page: confirm Custom domain shows `bravectra.com`.
3. Porkbun: Domain Management > Details > DNS Records > Quick DNS Config > **Github**. Enter host `www` and answer `troysnew.github.io`.
   Before confirming, note any existing MX and TXT records (email forwarding, SPF). Check they are still present afterwards.
4. After DNS resolves, tick **Enforce HTTPS** in Settings > Pages (can take up to 24 hours to become available).
5. Submit the contact form once and click the FormSubmit activation link sent to hello@bravectra.com.
