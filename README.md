# Sany Singh | Affordability++ & Risk--

A single-page personal portfolio and service website for **Sany Singh**, Web Developer & Digital Creator.

The site is plain HTML, CSS and a small amount of vanilla JavaScript. It has no framework, no build step, no dependencies, no API keys, no database and no backend.

---

## 1. Project structure

```text
.
├── index.html              # All page content and links
├── style.css               # Design tokens, layout and responsive styles
├── script.js               # Mobile menu behaviour and footer year
├── README.md               # This guide
├── assets/
│   ├── favicon.svg         # Brand favicon (++ and -- symbols)
│   └── icons/
│       ├── github.svg      # Mask icon for links and buttons
│       ├── instagram.svg   # Mask icon for links
│       ├── whatsapp.svg    # Mask icon for links and buttons
│       └── arrow-up-right.svg
└── previews/               # Desktop and mobile screenshots (not needed by the site)
```

Only `index.html`, `style.css`, `script.js` and `assets/` are required to run the website.

The icons are solid black SVGs used as CSS masks. Their colour comes from the surrounding text colour, so one file works on dark, orange and hover states.

---

## 2. Preview the website locally

### Option A: open the file directly

Double-click `index.html`. It opens in any modern browser.

The page works from a local file. An internet connection is needed for the Google Fonts (Space Grotesk and Inter). Without a connection, the site falls back to Arial or Helvetica.

### Option B: run a small local server (recommended)

From the project folder, run one of these commands and open the address in a browser:

```bash
# Python 3
python3 -m http.server 8000

# Node.js (no install needed)
npx serve .
```

Then open `http://localhost:8000`.

### Test screen sizes

Open the browser developer tools, turn on the device toolbar, and check:

`320px` · `360px` · `390px` · `412px` · `768px` · `1024px` · `1440px` · `1920px`

---

## 3. Modify personal information and text

Open `index.html`. Each section is marked with a comment block:

1. Header and navigation
2. Hero introduction
3. Social connections
4. About me
5. Website building service
6. Contact
7. Footer

Common edits:

| What to change | Where to look |
| --- | --- |
| Name, role, tagline, hero description | Hero section, `<h1>`, `.hero__role`, `.hero__tagline`, `.hero__desc` |
| About paragraphs | About section, `.about__body` |
| Service description and feature list | Services section, `.services__text` and `.services__list` |
| Contact text | Contact section, `.contact__text` |
| Page title and search description | `<head>`, `<title>` and `<meta name="description">` |
| Copyright year | Updated automatically by `script.js` |

The brand name appears in the header, hero panel, about paragraph, contact footer line and copyright line. Search for `Affordability` to find every copy.

Keep the `++` and `--` symbols inside `<span class="brand__token">...</span>` or `<span class="brand-stage__token">...</span>` so they stay orange.

---

## 4. Update social links

The same links appear in several places. Search and replace the full URL in `index.html`.

| Platform | URL |
| --- | --- |
| GitHub | `https://github.com/Chote-Maharaj` |
| Instagram | `https://www.instagram.com/chotemaharaj_77/` |
| WhatsApp | `https://wa.me/916289102797?text=Hi%20Sany%2C%20I%20came%20across%20your%20website%20and%20would%20like%20to%20discuss%20a%20website%20project.` |

Notes:

- The WhatsApp button uses `https://wa.me/<country code><number>`. The current number is `916289102797` (country code `91`).
- The text after `?text=` is the prefilled message. It must stay URL-encoded. Use an encoder if you change the message.
- External links already include `target="_blank" rel="noopener noreferrer"`, so they open safely in a new tab.
- Internal links (`#home`, `#about`, `#services`, `#contact`) use section IDs in the same file.

---

## 5. Change colours and fonts

Open `style.css` and edit the tokens at the top:

```css
:root {
  --bg: #101010;
  --bg-soft: #191919;
  --surface: #202020;
  --accent: #FF6B00;
  --accent-soft: #FF8533;
  --text: #F5F5F5;
  --text-muted: #A3A3A3;
  --border: #303030;
  --font-display: "Space Grotesk", Arial, Helvetica, sans-serif;
  --font-body: "Inter", Arial, Helvetica, sans-serif;
}
```

If you change the font families, also update the Google Fonts link in `index.html`.

The favicon colour is set separately in `assets/favicon.svg`.

---

## 6. GitHub repository and later updates

The live repository is:

`https://github.com/Chote-Maharaj/Affordability-Risk`

The `main` branch holds the site files at the repository root. `index.html`, `style.css` and `script.js` sit beside the `assets/` folder, so no nested project folder is needed.

To make a change later:

```bash
git clone https://github.com/Chote-Maharaj/Affordability-Risk.git
cd Affordability-Risk
# Edit the files you need.
git add .
git commit -m "Describe the change"
git push origin main
```

You can also use GitHub's web editor: open the file in the repository, choose the edit icon, then commit the change to `main`.

The `previews/` folder is optional and is not needed by the website.

---

## 7. Deploy with static hosting

No build command is needed. Use `.` or `/` as the output / publish directory.

### Vercel

1. Sign in to Vercel and choose **Add New → Project**.
2. Import the GitHub repository `Chote-Maharaj/Affordability-Risk`.
3. Framework preset: **Other**.
4. Build command: leave empty.
5. Output directory: `.` (or leave the default root).
6. Click **Deploy**.

### Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Pick the GitHub repository.
3. Build command: leave empty.
4. Publish directory: `.` (the project root).
5. Click **Deploy**.

### Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
2. Pick the repository.
3. Framework preset: **None**.
4. Build command: leave empty.
5. Build output directory: `/` (project root).
6. Click **Save and Deploy**.

### GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save. GitHub will show the published URL after a short wait.

After deployment, open the live URL and test the navigation, menu and all three social links.

---

## 8. After you add a custom domain

Open `index.html` and add these two tags inside `<head>` for complete link previews:

```html
<meta property="og:url" content="https://your-domain.example/">
<link rel="canonical" href="https://your-domain.example/">
```

They are left out now because no live domain is confirmed.

---

## 9. Accessibility and performance notes

- One `<h1>` and a logical heading order after it.
- A "Skip to main content" link for keyboard users.
- Visible focus rings, full keyboard operation and a labelled mobile menu that closes with Escape, outside click or link click.
- Text links use `rel="noopener noreferrer"` when they open a new tab.
- Decorative icons are hidden from screen readers; icon-only links have accessible names.
- No photographs, background videos, tracking scripts, pop-ups or animation libraries. The only external requests are the two Google Font families and the social links the visitor chooses to open.
- `prefers-reduced-motion` is respected.
- Hover and focus transitions are short and limited to colour, border and small movement.

No Lighthouse score is claimed here; run Lighthouse on the deployed URL to measure the live result.
