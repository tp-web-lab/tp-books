# TP Books home

The `tp-markdown-multi-pages` entry point for TP Books. It introduces existing books adapted for interactivity and hosts their presentations, adaptation reports and verification audits.

From the monorepo root, run `pnpm dev` (or `pnpm dev:home`) and open http://127.0.0.1:4341/. The home package mounts the built SICP book under `sicp/`, so its reading links work without a second server. Use `pnpm dev:sicp` on port 4340 when developing the book itself.

`pnpm prepare:docs` regenerates the SICP reports from recorded verification data and publishes them here, rewriting links to book passages and report downloads. It does not rerun browser campaigns. `dev` and `build` prepare these reports and build the reading site before serving/copying it. The generated `dist` can be deployed as a single site, including `sicp/`.

Keep learning content and short usage instructions in each book. Put adaptation methods, technical difficulties, performance measurements and audits in this home site. Retain attribution and necessary notices in the reading edition.

Run `HOME_URL=http://127.0.0.1:4341/ pnpm verify:browser` against a running home server to check the presentation, all reports, downloads, illustration, reading links and an exercise anchor. Vite may choose another port if 4341 is already occupied; use the address printed at startup.

For a standalone SICP development server, use `SICP_URL=http://127.0.0.1:4340/ HOME_URL=http://127.0.0.1:4340/tp-books/ pnpm verify:browser`. This additionally checks the toolbar return from the directly launched book; the regular checks also cover the return from its integrated copy.

`SICP_URL=http://127.0.0.1:4340/ BOOK_URL=http://127.0.0.1:4341/sicp/ pnpm verify:history` checks browser Back after leaving a scrolled reading page through the TP Books button, in Chromium and Firefox, with and without a fragment. Both servers must be running; use their actual ports. The reading position is stored in the existing history entry and restoration stops immediately on reader input.

For native Safari, start `safaridriver` with remote automation enabled, then run `SAFARI_DRIVER_URL=http://127.0.0.1:4445 SICP_URL=http://127.0.0.1:4340/ BOOK_URL=http://127.0.0.1:4341/sicp/ pnpm verify:history:safari`. This checks both launch modes with and without a heading anchor. It compares the complete URL and scroll position after Back, then checks again after asynchronous layout has settled.

The Safari history check also resumes reading with a native WebDriver wheel action after Back, then introduces a temporary 1 px layout change. It records both resulting positions and fails if restoration pulls the reader back. The temporary element is removed after measurement.

`pnpm verify:history:cycles` uses the same server variables and tests three Back/Forward cycles plus one final Back, in Chromium, Firefox and native Safari. It changes the reading position on both sites between visits and compares all seven transitions per scenario, with and without a SICP anchor. `HISTORY_BROWSERS=firefox` restricts the run. The latest positions are saved by tp-markdown-multi-pages itself; neither TP Books nor SICP installs a separate history-restoration script. Verification fingerprints include the common library implementation and its built entry point. Measurements are published by `prepare:docs`; it does not run the browsers.
