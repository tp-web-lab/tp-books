import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { rewriteAuditLinks } from "./report-links.mjs";
const root = new URL("../", import.meta.url),
	book = new URL("../../sicp/", import.meta.url);
const read = (name, base = root) => readFileSync(new URL(name, base), "utf8");
test("Audit links distinguish home reports, book passages and downloads", () => {
	assert.equal(
		rewriteAuditLinks(
			"[Audit](audit.md#book-index) [Page](07-1-1-the-elements-of-programming.md#example-001) [Data](docs/scheme-browser-results.json) [External](https://example.org/a.md)",
		),
		"[Audit](sicp-audit.md#book-index) [Page](./sicp/#/07-1-1-the-elements-of-programming.md#example-001){target=_top} [Data](docs/sicp-scheme-browser-results.json) [External](https://example.org/a.md)",
	);
});
test("Exercise test downloads resolve to the mounted book and home report", () => {
 assert.equal(rewriteAuditLinks("[Test](exercises/exercise-1-3.test.scm) [Results](docs/exercise-tests-results.json)"), "[Test](./sicp/docs/exercises/exercise-1-3.test.scm) [Results](docs/sicp-exercise-tests-results.json)");
});
test("Home publishes the actual generated audits, with all local sidebar pages", () => {
	for (const name of ["audit", "text-conformity", "browser-compatibility"])
		assert.equal(
			read(`public/docs/sicp-${name}.md`),
			rewriteAuditLinks(read(`reports/${name}.md`, book)),
		);
	for (const [, target] of read("public/docs/sidebar.md").matchAll(
		/\]\(([^)]+)\)/g,
	))
		assert.ok(existsSync(new URL("public/docs/" + target, root)), target);
});
test("SICP reading pages no longer publish technical audits or verification notices", () => {
	for (const name of [
		"audit.md",
		"text-conformity.md",
		"browser-compatibility.md",
		"numbering-demo.md",
	])
		assert.equal(existsSync(new URL("public/docs/" + name, book)), false, name);
	for (const name of readdirSync(new URL("public/docs/", book)).filter((n) =>
		n.endsWith(".md"),
	))
		assert.doesNotMatch(
			read("public/docs/" + name, book),
			/<!-- verification:|\]\((?:audit|text-conformity|browser-compatibility|numbering-demo)\.md/,
			name,
		);
	assert.match(read("public/docs/cover.md"), /learning by doing/i);
});

test("SICPy has a collection presentation and the current generated audit", () => {
 const pythonBook=new URL("../../sicp-py/", import.meta.url);
 assert.equal(read("public/docs/sicp-py-audit.md"), read("reports/audit.md",pythonBook));
 assert.match(read("public/docs/sicp-py.md"), /sicp-py\/#\/cover\.md/);
 for(const browser of ["chrome","firefox","safari"]) {
  assert.ok(existsSync(new URL(`public/docs/sicp-py-${browser}-reading.json`,root)));
 }
});

test("SICP JavaScript publishes all five chapters and its current audit", () => {
 const jsBook=new URL("../../sicp-js/",import.meta.url);
 assert.equal(read("public/docs/sicp-js-audit.md"),read("reports/audit.md",jsBook));
 assert.match(read("public/docs/sicp-js.md"),/sicp-js\/#\/cover\.md/);
 const manifest=JSON.parse(read("manifest.json",jsBook));
 assert.deepEqual([...new Set(manifest.pages.map(p=>p.id.split(".")[0]))],["1","2","3","4","5"]);
 for(const browser of ["chrome","firefox","safari"])assert.ok(existsSync(new URL(`public/docs/sicp-js-${browser}-reading.json`,root)));
});
