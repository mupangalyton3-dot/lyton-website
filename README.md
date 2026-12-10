# Lyton Mupanga — Static Website V2

Multi-page HTML/CSS/JS site for GitHub + Netlify. No build command or framework required.

## Safe deployment
1. Back up your current GitHub repository.
2. Unzip this package and merge its contents into the repository root.
3. Preserve all existing personal image files (`lyton-mupanga.jpg`, `lyton1.jpg` ... `lyton31.jpg`) and existing assets. This package references those root-level images and does not include or replace them.
4. Check filename case exactly (for example `.jpg` vs `.JPG`).
5. Commit once to `main`; Netlify should deploy automatically.
6. Test every page and submit one contact-form test.

## Netlify Forms
The form is named `contact`, includes `form-name`, and posts to `/success.html`. Ensure Netlify form detection is enabled. If detection was previously disabled, enabling it may require a new deploy before the form is detected. Check the Forms dashboard after deployment.

## Content integrity
Venture profiles are intentionally conservative; verify current status and official links. Journal article pages are starter templates and must be replaced with final writing before promotion. Add only verified achievements, metrics, testimonials, publications and social URLs.

Canonical URLs and sitemap currently use https://lytonmupanga.netlify.app/.
