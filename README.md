# JadeFixes: one-page site

Static, no build step, no dependencies. Plain HTML + CSS with system fonts, plus one small script
(`js/inquiry.js`) that enhances the inquiry form. Everything works without JavaScript.

Deploys: Cloudflare Pages project `jadefixes-pages` rebuilds on every push to `main`.

```
index.html          the page
css/tokens.css      colors, type scale, spacing
css/base.css        reset, type, buttons, focus, skip link
css/sections.css    header, hero + illustration, "Pick a fix" strip, fix packages, audits, how it works, footer
css/mockups.css     compact before/after crops (illustrative demo)
css/form.css        inquiry section and form states
js/inquiry.js       form: service preselect, validation, sending/success/error, duplicate-submit guard
favicon*.png/.ico   favicons (16/32 PNG, multi-size ICO), apple-touch-icon.png, android-chrome-*.png
site.webmanifest    app name/icons for "Add to home screen" (maskable icon has full-bleed jade)
img/                header icon (jade-icon.png), hero illustration (jade-hero-700/1200.webp), fox accent, social share image
robots.txt          allows all crawlers
```

## Run locally

From this folder:

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173/.

## Package links

Each fix has a stable anchor a pitch can link to directly:

- `https://jadefixes.com/#call-button-fix`: Mobile Call Button Fix
- `https://jadefixes.com/#broken-link-cleanup`: Broken Link Cleanup
- `https://jadefixes.com/#search-share-fix`: Search & Share Fix
- `https://jadefixes.com/#mobile-layout-fix`: Mobile Layout Fix

$59 audits (after the fixes and the before/after demo):

- `https://jadefixes.com/#seo-snapshot`: SEO Snapshot
- `https://jadefixes.com/#broken-link-audit`: Broken Link Audit
- `https://jadefixes.com/#mobile-contact-audit`: Mobile & Contact Audit

`#audits` jumps to the audit section, `#fixes` to the fix section, `#inquiry` to the form. The old `#offer` link still works (it lands on the section heading).

## Inquiry form (Web3Forms)

The form in `#inquiry` posts to `https://api.web3forms.com/submit` with the site's Web3Forms access key
(a public form key, meant to sit in HTML). Web3Forms emails each submission to the inbox that key was
registered with.

Fields sent: `service`, `website` (normalized to start with `https://`), `email` (Web3Forms uses it as
reply-to), `message`, optional `name`, plus `subject` = `JadeFixes inquiry: <service>` and
`from_name` = `JadeFixes.com`. A hidden `botcheck` checkbox is Web3Forms' honeypot spam check.

How CTAs drive it: every "Ask about…" link points to `#inquiry`. Links with `data-service="<name>"`
preselect that service; links with `data-service=""` reset it to "I'm not sure". Typed values are never
touched. The header "Contact Jade" button uses `data-keep-service`, so it jumps to the form without
changing the selected service. The `data-service` value must match an `<option value>` in the form exactly.

With JavaScript: inline accessible validation, "Sending…" state, one request at a time, success message
(form clears), error message (everything typed is kept). Without JavaScript: native browser validation,
and the form posts straight to Web3Forms, which shows its own confirmation page.

Direct email stays available beside the form: `jade@jadefixes.com`.

## Indexing and social previews

The page is set up to be indexed: there's no robots meta tag, and `robots.txt` allows everything.
Canonical and `og:url` point to `https://jadefixes.com/`.

Share image: `img/og-jadefixes.jpg` (1200×630, cropped from the supplied scene art), referenced by
absolute URL `https://jadefixes.com/img/og-jadefixes.jpg`. It only resolves once the site is live there.

## Fox mascot

`img/voltage-jade-fox.png` (192px, transparent, trimmed from the supplied art) sits in the "Prefer email?"
box beside the form at 64px as a decorative accent (`alt=""`).
