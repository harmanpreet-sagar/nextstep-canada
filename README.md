# NextStep Canada (canadian-credential-equivalency-helper)

High-fidelity prototype for **SFWRENG 4HC3 – Design Project M4 (Group DT3)**.

NextStep Canada helps internationally educated nurses find out how their qualifications compare with Ontario's requirements, what to do first, and what it will cost. Every requirement links to its official source and shows when it was last checked.

It is a plain HTML/CSS/JavaScript site. There is no framework and no build step.

## Run it

- **Live:** deploy to Vercel (see below) and share the URL.
- **Locally:** open `index.html` in a browser. Or run `python -m http.server` in this folder and go to <http://localhost:8000>.

## Deploy on Vercel

1. Push this folder to GitHub.
2. In Vercel: **Add New → Project →** import the repo.
3. Use these settings:
   - **Framework Preset:** Other
   - **Build Command:** leave empty
   - **Output Directory:** leave empty (the site is the repo root)
4. Click **Deploy**. Every push to `main` redeploys.

## Demo walkthrough (for graders)

1. **Home** → *Sign in* → **Use demo account** → *Sign in*. This loads Winnie Cheung, a registered nurse trained in Hong Kong. *Create account* also has a **Use demo details** button. Both password fields have a **Show/Hide** toggle.
2. **Profile** (step 1) is pre-filled. Change anything you like, then *Save and continue*.
3. **Documents** (step 2):
   - Upload a real PDF, JPG or PNG, or click *Use sample file*.
   - Open **What is this?** for an explanation and an example.
   - Use **Preview** to see the uploaded file and its upload date. Images and PDFs both preview, including on phones. Sample files open a mock document marked SAMPLE.
   - Then *Submit for assessment*.
4. **Review** (step 3): the assessment shows as *in review*. Click **Skip ahead (demo)**.
5. **Report** (step 4): filter by Met / Action needed / To confirm. Each row shows its official source, the last-checked date, and a *Confirmed* or *Check with CNO* badge.
6. **Plan** (step 5):
   - Steps are in order, each with its cost and time.
   - Use the status dropdowns and target dates to track progress.
   - Open **Details** to see sources and change history.
   - The **NCLEX-RN fee change** banner demonstrates the "what changed" feature.
7. **Share my plan:** copy the read-only link, preview the shared view (no login needed), send by email (simulated), or print.
8. **Bell icon:** in-app notifications. **Avatar menu → Notification settings:** email, SMS and in-app options.
9. **Help:** FAQ, plain-language glossary with search, ask a question, report outdated info.
10. **EN / FR** toggle (top right) switches the entire app to French.
11. **Footer → Reset demo** clears all saved data.

The site works on phones and desktops (responsive down to 360 px).

## Files

```
index.html        page shell
css/styles.css    all styles (design tokens at the top)
js/data.js        requirement content, fees, sources, change history (EN + FR)
js/i18n.js        interface text (EN + FR) and dropdown options
js/app.js         screens, routing (#/route) and interactions
assets/           favicon
lib/pdfjs/        pdf.js 3.11.174 (Mozilla, Apache-2.0), used for PDF previews
```

**To change content** (fees, steps, wording), edit `js/data.js` or `js/i18n.js`. Every text has an `en` and an `fr` version, so update both.

## Sources (checked Dec 6, 2026)

- College of Nurses of Ontario: registration guide for applicants educated outside Canada; fees; English/French proficiency; evidence of practice; transition to practice; approved credential assessment providers.
- NCSBN: NCLEX fee changes effective Feb 1, 2027.
- WES: instructions for CNO applicants, and its fees.

This is a prototype. It is not an official assessment, and CNO makes all final decisions.
