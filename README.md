# Scripture Slides for ProPresenter

Paste a sermon (or upload a PDF / Word / .txt file) and every Bible reference becomes ProPresenter-ready slides.

- **BSB, KJV, ASV** (public domain) are built in and fill automatically.
- **NIV, ESV, NKJV, NLT, CSB, NASB, AMP, MSG, NET**: each passage gets a link to Bible.com (or Bible Gateway). Copy the verses there, paste them back, and the slides build themselves. Version initials stay on every slide.
- Copy everything, or download a .txt, then in ProPresenter use **File → Import** with *Slides delimited by: Paragraph Break*, 1 per slide.

`index.html` is the built app (`src.html` + `core.js` combined): after editing either, run `node build.js`. Hosted with GitHub Pages; no server needed.
