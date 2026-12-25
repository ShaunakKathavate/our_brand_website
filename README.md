# ChronoSoph Technologies: Agency Website

The website for our digital growth agency for micro, small and medium businesses.
It's a plain HTML/CSS/JavaScript site with **no build step**, so it can be hosted free on **GitHub Pages**.

Brand colours: navy blue `#0B2545`, royal blue `#1E5AA8`, saffron `#FF9933`.

---

## 1. What's in this folder

```
├── index.html          Home page
├── services.html       Services (websites, Google/SEO, WhatsApp & AI, ads, care plans, AI)
├── industries.html     Industries we serve
├── designs.html        Sample designs visitors can preview with their own name and colours
├── work.html           Case studies (placeholder cards to replace)
├── pricing.html        Packages and prices
├── about.html          Our story and founders
├── contact.html        Free audit form (sends via WhatsApp) + contact details
├── privacy.html        Privacy Policy template
├── terms.html          Terms & Refund Policy template
├── 404.html            "Page not found" page
├── robots.txt          Tells search engines what to crawl
├── sitemap.xml         List of pages for Google
├── .nojekyll           Tells GitHub Pages to serve files as they are
├── .gitignore
└── assets/
    ├── css/style.css   All styling (colours at the top in :root)
    ├── js/main.js      Menu, form and WhatsApp settings
    └── img/            Logo (logo.png, for light backgrounds), logo-light.png (for dark backgrounds), favicons, social share image
```

---

## 2. Replace the placeholders (do this first)

Use **Find and Replace across all files** in VS Code (`Ctrl+Shift+H` on Windows, `Cmd+Shift+H` on Mac):

| Find | Replace with |
|---|---|
| `yourbrand.in` | Your domain (e.g. `mybusiness.in`) |
| `hello@yourbrand.in` | Your business email (replaced automatically by the line above if the domain matches) |
| `+91 XXXXX XXXXX` | Your phone number as shown to visitors |
| `+910000000000` | Your phone number for call links (no spaces) |
| `910000000000` | Your WhatsApp number (country code + number, digits only) |
| `Your City` | Your city |

Then also:

1. **Text in square brackets** like `[Founder 1 name]`, `[Office address]` and `[Write 2–3 short paragraphs…]`: search for `[` and fill each one in.
2. **Founder photos:** done for both founders (`assets/img/founders/`). To replace one, keep a 4:5 portrait crop under 200 KB with the same file name.
3. **Prices** in `pricing.html` and the home page: adjust to your real prices.
4. **Case studies** in `work.html`: replace the placeholder cards with real projects (with client permission) and delete the yellow "For the founders" note.
5. **Logo:** `assets/img/logo.png` is the ChronoSoph Technologies logo for light backgrounds (the header). `logo-light.png` is the same logo with white lettering for dark backgrounds (the footer). `favicon.png` and `apple-touch-icon.png` are the C mark on its own.
6. **Social share image:** replace `assets/img/og-image.png` (1200×630 px) with one showing your real name.
7. **Map:** in `contact.html`, change `q=India` in the Google Maps link to your office address, e.g. `q=Your+Office+Name+City`.
8. **Booking link:** in `contact.html`, replace `https://calendly.com/` with your Calendly, Cal.com or Zoho Bookings link.
9. **Legal pages:** have a lawyer review `privacy.html` and `terms.html` before going live, and remove the "Template only" notes.
10. **GSTIN / Udyam** in the footer: add them once registered, or delete that line.

11. **Plan finder:** if you change plan names or prices, also update `PLANS` in `assets/js/main.js` so the home page plan finder matches.

### Sample designs
Each design in `designs.html` is one `<article class="design">` block, drawn with HTML and CSS (no images). Edit its text there, and its
default colour in `style="--c:#..."`. Three of them are repeated on the home page. They are labelled as samples; keep client work in `work.html`.
Links can pre-fill the contact form: `contact.html?plan=Commerce`, `?design=clinics`, `?domain=mybusiness.in`.

### Changing colours
Open `assets/css/style.css`. All colours are at the top under `:root`. Change them there and the whole site updates.

### Settings in `assets/js/main.js`
```js
const SITE_CONFIG = {
  whatsappNumber: "910000000000",  // your WhatsApp number
  formspreeId: ""                  // optional, see below
};
```
The free audit form opens WhatsApp with the visitor's details filled in. To **also** receive enquiries by email,
create a free form at [formspree.io](https://formspree.io), and paste its form ID (the part after `/f/`) into `formspreeId`.

---

## 3. Put it on GitHub

### Option A: no command line (easiest)
1. Create a free account at [github.com](https://github.com).
2. Click **New repository** → name it (e.g. `yourbrand-website`) → **Public** → **Create repository**.
3. Click **uploading an existing file**, then drag in **everything inside this folder** (not the folder itself), including the `assets` folder.
   - Hidden files (`.nojekyll`, `.gitignore`) may not show in your file browser. To include them, use GitHub Desktop or Option B, or create `.nojekyll` on GitHub via **Add file → Create new file** with that name and no content.
4. Click **Commit changes**.

### Option B: with Git
```bash
cd path/to/this/folder
git init
git add .
git commit -m "First version of our website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/yourbrand-website.git
git push -u origin main
```

---

## 4. Make it live with GitHub Pages (free)

1. In your repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, then **Save**.
3. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/yourbrand-website/`.

### Use your own domain (e.g. www.yourbrand.in)
1. Buy the domain (GoDaddy, Namecheap, Hostinger, BigRock, etc.).
2. In **Settings → Pages → Custom domain**, enter `www.yourbrand.in` and save. GitHub creates a `CNAME` file for you.
3. At your domain provider, add these DNS records:
   - **CNAME**: name `www` → value `YOUR-USERNAME.github.io`
   - **A records** for the bare domain (`@`), pointing to GitHub's IP addresses:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
4. Wait for DNS to update (minutes to a few hours), then tick **Enforce HTTPS** in Settings → Pages.

Check GitHub's current guide if anything has changed: <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site>

---

## 5. After launch checklist

- [ ] Test every page on your phone, and the WhatsApp button and form
- [ ] Add the site to **Google Search Console** and submit `sitemap.xml`
- [ ] Add **Google Analytics 4** (paste its tag just before `</head>` on every page) and update the privacy policy
- [ ] Link the website from your **Google Business Profile**, Instagram and LinkedIn
- [ ] Run **PageSpeed Insights** (pagespeed.web.dev) and fix anything flagged
- [ ] Test the share preview by pasting your URL into WhatsApp

## 6. Good next steps
- **AI chat assistant:** add a chatbot widget (e.g. Tidio, Crisp or a WhatsApp AI provider) by pasting its script before `</body>`. This lets your own site show off the service you sell.
- **Regional language pages:** copy a page (e.g. `index.html` → `index-mr.html` or `index-hi.html`), translate it, and link the two versions from the menu.
- **Blog:** add a `blog/` folder with simple article pages to build Google traffic.
- **Industry pages:** create one page per niche (e.g. `clinics.html`) as you specialise.

---

### Editing tips
- Every page has the same header and footer. If you change the menu or footer, change it on **all** pages (use Find and Replace).
- Keep image files small: under 200 KB each, in `.webp` or `.jpg` format.
- Preview locally by double-clicking `index.html`, or use the VS Code **Live Server** extension.
