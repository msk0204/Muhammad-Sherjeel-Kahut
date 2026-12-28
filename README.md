# Muhammad Sherjeel Kahut — Official Website

A responsive, black-and-gold personal website built with plain HTML, CSS and JavaScript for free GitHub Pages hosting.

## Files
- `index.html` — all seven website sections, metadata and Person structured data
- `styles.css` — responsive visual system and layout
- `script.js` — navigation, reveal effects, profile links and feature link
- `assets/` — favicon, social preview artwork and your portrait goes here
- `robots.txt` and `sitemap.xml` — search crawler basics

## Before publishing — required personalisation

1. Add an authentic portrait as `assets/profile.jpg` (JPG or JPEG). The site has a designed monogram placeholder if you do not add one.
2. Open `script.js` and replace the empty `linkedin`, `instagram`, and `github` values with your exact public profile URLs. If you do not want to show a profile, leave it empty.
3. Add the Roze Pakistan post URL to `FEATURE_URL` in `script.js` when you have its exact public URL.
4. In `index.html`, replace `YOUR-GITHUB-USERNAME` in the Person JSON-LD `url` with your GitHub Pages address.
5. Replace `YOUR-GITHUB-USERNAME` in `robots.txt` and `sitemap.xml` with the same address.
6. Review all achievement and role wording. Keep the 12 visits / 3 MOUs phrased as reported contributions unless the organisation has formally confirmed the exact attribution.
7. Add exact certificate names, issuers, dates and public credential links only after checking the certificates. The current section groups learning areas and does not invent individual certificate titles.
8. Do not use an AI-generated portrait as if it were an untouched photograph. Use a real photo or clearly disclose AI enhancement.

## Preview locally
Open `index.html` in a browser. For a more reliable local preview, run a simple static server from this folder, e.g. `python -m http.server 8000`, then visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Sign in to GitHub and create a new **public** repository named exactly `YOUR-GITHUB-USERNAME.github.io` (replace with your actual GitHub username).
2. Upload the contents of this folder to the repository root — `index.html` must be at the root, not inside another folder.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
5. Wait for GitHub Pages to publish. Your site will be at `https://YOUR-GITHUB-USERNAME.github.io/`.

## Google visibility setup

1. Open Google Search Console and add the exact site URL as a URL-prefix property.
2. Verify ownership using the method Search Console provides. If it offers an HTML file or meta tag, add it exactly as instructed.
3. Submit `https://YOUR-GITHUB-USERNAME.github.io/sitemap.xml`.
4. Use URL Inspection on the homepage and request indexing.
5. Keep the site updated with genuine new projects, verified achievements and links to independent coverage.

Indexing and ranking are controlled by Google; submission is not a guarantee of indexing or first-page placement.

## Privacy and accuracy
This site intentionally uses city-level location only. Do not publish a home address, personal phone number, student ID, private documents or private contact details. Review every public claim before publishing. GitHub Pages sites are public.
