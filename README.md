# JadeFixes: one-page site (local draft)

Static, no build step, no dependencies, no JavaScript. Plain HTML + CSS with system fonts.

```
index.html          the page
css/tokens.css      colors, type scale, spacing
css/base.css        reset, type, buttons, focus, skip link
css/sections.css    header, hero, fix packages, how it works, Jade, contact, footer
css/mockups.css     before/after phone mockups (illustrative demo)
favicon.svg         simple jade-bar mark
img/                fox accent + social share image
robots.txt          allows all crawlers
```

## Run locally

From this folder:

```bash
python3 -m http.server 4173
```

Then open http://localhost:4173/. Opening `index.html` directly from disk also works.

## Package links

Each fix has a stable anchor a pitch can link to directly:

- `https://jadefixes.com/#call-button-fix`: Mobile Call Button Fix
- `https://jadefixes.com/#broken-link-cleanup`: Broken Link Cleanup
- `https://jadefixes.com/#search-share-fix`: Search & Share Fix
- `https://jadefixes.com/#mobile-layout-fix`: Mobile Layout Fix

$59 audits (secondary offer, right after the fix cards):

- `https://jadefixes.com/#seo-snapshot`: SEO Snapshot
- `https://jadefixes.com/#broken-link-audit`: Broken Link Audit
- `https://jadefixes.com/#mobile-contact-audit`: Mobile & Contact Audit

`#audits` jumps to the audit section. `#fixes` jumps to the fix section. The old `#offer` link still works (it lands on the section heading).

## Contact destination

Every inquiry link is a mailto to `jade@jadefixes.com`, with body fields "Site URL:" and "What's wrong:".

- General links (hero button, "Not sure which fix fits?", the Ask block, footer): subject `JadeFixes inquiry`.
- Each audit's "Ask about this audit" button: subject `JadeFixes inquiry: <audit name> ($59 audit)`, body starts
  with `Audit: <audit name>`, then "Site URL:" and an optional "Anything you've noticed:".
- Each package's "Ask about this fix" button: subject `JadeFixes inquiry: <package name>`, and the body starts
  with `Fix: <package name>`.

To change the address, replace `jade@jadefixes.com` everywhere in `index.html` (12 links).

## Indexing and social previews

The page is set up to be indexed: there's no robots meta tag, and `robots.txt` allows everything.
Canonical and `og:url` point to `https://jadefixes.com/`.

Share image: `img/og-jadefixes.jpg` (1200×630, cropped from the supplied scene art), referenced by
absolute URL `https://jadefixes.com/img/og-jadefixes.jpg`. It only resolves once the site is live there.

## Fox mascot

`img/voltage-jade-fox.png` (192px, transparent, trimmed from the supplied art) sits beside Jade's signature
at 64px as a decorative accent (`alt=""`).
