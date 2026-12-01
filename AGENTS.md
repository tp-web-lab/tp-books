# TP Books

- Each book is a package in packages/. Preserve supplied sources under source/ unchanged.
- Generate book pages reproducibly; document corrections with their source and location.
- Prefer native markup, and use TP components for interactive controls. All TP components render in light DOM.
- Never treat expected printed output as executable input. Verify actual interpreter results independently.
- Distinguish incomplete exercises, intentional errors, engine limitations and adaptation defects in the audit.
- Do not claim complete compatibility based only on generation or build success.
- Run the book's tests and build after changes. Do not commit node_modules or dist.

- `packages/home` is the collection entry point. Publish book presentations, adaptation methods, technical difficulties and audits there; keep reading packages focused on educational content and practical activity instructions. Generated audits belong outside each book’s public reading tree.
