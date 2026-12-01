import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { rewriteAuditLinks } from "./report-links.mjs";
const bookRoot = new URL("../../sicp/", import.meta.url);
const output = new URL("../public/docs/", import.meta.url);
execFileSync(
	process.execPath,
	[fileURLToPath(new URL("scripts/audit.mjs", bookRoot))],
	{ stdio: "inherit" },
);
mkdirSync(output, { recursive: true });
for (const name of ["audit", "text-conformity", "browser-compatibility"]) {
	const text = readFileSync(new URL(`reports/${name}.md`, bookRoot), "utf8");
	writeFileSync(new URL(`sicp-${name}.md`, output), rewriteAuditLinks(text));
}
writeFileSync(
	new URL("sicp-numbering-demo.md", output),
	rewriteAuditLinks(
		readFileSync(new URL("scripts/numbering-demo.md", bookRoot), "utf8"),
	),
);
for (const name of [
	"scheme-browser-results",
	"tracer-results",
	"tracer-steps-chrome",
	"tracer-steps-firefox",
	"tracer-chrome",
	"tracer-firefox",
	"tracer-firefox-first-attempt",
	"tracer-firefox-retry-attempt",
	"solution-browser-results",
    "exercise-tests-results",
	"browser-compatibility-results",
]) {
	copyFileSync(
		new URL(`reports/${name}.json`, bookRoot),
		new URL(`sicp-${name}.json`, output),
	);
}
console.log("Published SICP adaptation reports in TP Books home.");

const pythonBook = new URL("../../sicp-py/", import.meta.url);
execFileSync(process.execPath, [fileURLToPath(new URL("scripts/audit.mjs", pythonBook))], {stdio:"inherit"});
copyFileSync(new URL("reports/audit.md", pythonBook), new URL("sicp-py-audit.md", output));
for (const name of ["chrome-tracer", "firefox-tracer", "safari-tracer", "index-catalog", "chrome-index", "firefox-index", "safari-index", "presentation", "chrome-presentation", "firefox-presentation", "safari-presentation", "notation-audit", "native", "native-tests", "adaptations", "test-oracles", "chrome-example", "firefox-example", "safari-example", "chrome-exercise", "firefox-exercise", "safari-exercise", "chrome-reading", "firefox-reading", "safari-reading", "chrome-question-ui", "chrome-includes-ui", "firefox-includes-ui", "safari-includes-ui", "collection"]) {
    const file = new URL(`reports/${name}.json`, pythonBook);
    if (existsSync(file)) copyFileSync(file, new URL(`sicp-py-${name}.json`, output));
}

// Arithmetic trace checks are shared by both reading packages.
for (const [book,root] of [["sicp",bookRoot],["sicp-py",pythonBook]]) {
  for(const browser of ["chrome","firefox","safari"]) {
    const source=new URL(`reports/arithmetic-tracer-${browser}.json`,root);
    if(existsSync(source)) copyFileSync(source,new URL(`${book}-arithmetic-tracer-${browser}.json`,output));
  }
}

for (const [book,root] of [["sicp",bookRoot],["sicp-py",pythonBook]]) {
 for(const browser of ["chrome","firefox","safari"]) {
  const source=new URL(`reports/short-tracer-${browser}.json`,root);
  if(existsSync(source)) copyFileSync(source,new URL(`${book}-short-tracer-${browser}.json`,output));
 }
}

for(const browser of ["chrome","firefox","safari"]) {
 const source=new URL(`reports/additional-tracer-${browser}.json`,bookRoot);
 if(existsSync(source)) copyFileSync(source,new URL(`sicp-additional-tracer-${browser}.json`,output));
}

for(const browser of ["chrome","firefox","safari"]) {
 const source=new URL(`reports/extended-tracer-${browser}.json`,bookRoot);
 if(existsSync(source)) copyFileSync(source,new URL(`sicp-extended-tracer-${browser}.json`,output));
}

const javascriptBook = new URL("../../sicp-js/", import.meta.url);
execFileSync(process.execPath, [fileURLToPath(new URL("scripts/audit.mjs", javascriptBook))], {stdio:"inherit"});
copyFileSync(new URL("reports/audit.md", javascriptBook), new URL("sicp-js-audit.md", output));
for (const name of ["chrome", "firefox", "safari", "chrome-exercise", "firefox-exercise", "safari-exercise", "chrome-reading", "firefox-reading", "safari-reading", "chrome-math", "firefox-math", "safari-math", "chrome-figures", "firefox-figures", "safari-figures", "chrome-examples-list", "firefox-examples-list", "safari-examples-list", "book-output", "index-catalog", "presentation", "tracer-preflight", "tracer-enabled", "chrome-tracer", "firefox-tracer", "safari-tracer", "chrome-tracer-page", "firefox-tracer-page", "safari-tracer-page"]) {
 const source=new URL(`reports/${name}.json`,javascriptBook);
 if(existsSync(source)) copyFileSync(source,new URL(`sicp-js-${name}.json`,output));
}
