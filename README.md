# TP Books

A pnpm monorepo of interactive books built with TP Components.

## Books

| Package | Book |
| --- | --- |
| `@tp/book-home` | Presentations, adaptation reports and audits |
| `@tp/book-sicp` | Structure and Interpretation of Computer Programs |
| `@tp/book-sicp-py` | SICPy, Source Academy’s Python edition, chapters 1–3 |
| `@tp/book-sicp-js` | SICP JavaScript, Source Academy’s edition, chapters 1–5 |

## Local development

Clone this repository alongside `tp-components`. The SICP package links to the sibling TP Components checkout, just like TP Examples.

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:4341/ for the TP Books home site. The TP Components distribution must be built first; an old distribution will not provide the current interpreter simple mode.

```sh
pnpm adapt  # regenerate the section pages from the original XML Scheme/PDF branches
pnpm test   # structural and Scheme execution regression tests
pnpm build  # build home and the reading site; deploy packages/home/dist
```

Each book lives in `packages/NAME`, with its own source, documentation pages, adaptation scripts and tests. `pnpm dev:sicp` opens the first book directly on port 4340. The home site includes its built copy under `sicp/`. This repository is private from npm's point of view (`private: true`); it is a collection of websites, not an npm publication.

See [SICP](packages/sicp/README.md) for the adaptation status and [NOTICE](NOTICE.md) for attribution and licenses.

Presentations, adaptation difficulties and generated audits belong to [home](packages/home/README.md). Reading editions retain the educational content, interactive usage instructions and attribution, without technical audit appendices.

`pnpm dev:sicp-py` opens SICPy on port 4343. Home includes this reading edition under `sicp-py/`. See [SICPy](packages/sicp-py/README.md) for regeneration and browser-verification commands.

`pnpm dev:sicp-js` opens SICP JavaScript on port 4344. Home includes it under `sicp-js/`. See [SICP JavaScript](packages/sicp-js/README.md) and its audit in Home for verified coverage and remaining adaptations.
