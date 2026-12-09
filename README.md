# CSC 642 — PEAR | Phase 5

A student-built, mobile-first functional prototype of a Facebook redesign for older adults. This is a local simulation, not Facebook or an official Meta product.

## Setup
No packages, database, account, or API key required. Use a modern browser. Open `index.html` directly, or (recommended) run `python3 -m http.server 8000` in the repository directory and open http://localhost:8000. On Windows use `py -m http.server 8000` if necessary. In GitHub Codespaces, run the same command and open forwarded port 8000 in the browser.

## Implemented flows
1. Home → Create post → Picture post → select photos → Next → confirmation → Proceed → new post appears in the home feed and profile grid. Cancel returns to selection without publishing. Next is disabled until a photo is selected.
2. Profile → Edit Profile → edit name, bio, location and visibility → Save Changes → success dialog and updated profile. Empty names are rejected; Cancel discards edits. Visibility controls whether bio and location appear in the simulated public profile and location in the feed. Changes persist in localStorage when available.

3. Search: filter a small mock account list by name or username, with empty and no-match feedback. Opening other accounts is not implemented.

## Limitations and design differences
Mock photos are cropped from the team's supplied prototype overview and are low resolution; replace with original authorized assets if available. The interface approximates the screenshots, not exact Figma dimensions. The secondary screens are navigation previews; real messaging, marketplace, video, sharing, authentication, photo uploads and Facebook integration are not implemented. No information is sent to other users. Local storage is browser/origin specific; clear site data to reset. The confirmation dialog uses an explicit OK button rather than an automatic delay. Privacy is a simulated display preference, not a security boundary. Phase 4 report (pp. 17–19) was reviewed: Create post label, alerts moved to profile header, prominent Edit Profile, increased type size, highlighted navigation, and explicit privacy explanation are reflected in this revision. The optional confirmation preference described in Phase 3 is not implemented; posting confirmation is always shown. Story viewing and other secondary features remain limited.

## Development
HTML, CSS and vanilla JavaScript were selected to minimize setup and support easy collaboration. Initial implementation was AI-assisted using the supplied screenshots and rubric. The team should document its own review, modifications, testing and contributions accurately.

## Manual testing checklist
See TESTING.md. The team should complete browser testing before presentation and submission.
