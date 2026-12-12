import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url));
const rawDocs = (file) => read("public/docs/" + file).toString();
const timelineData = "public/data/lois/frise-histoire-optique.json";
const timelineHtml = () => read("public/data/lois/frise-histoire-optique.html").toString();
// Follow declarative content as the reader does; comments are not active content.
function expand(html, source, chain = []) {
 assert.ok(!chain.includes(source), `Recursive inclusion: ${source}`);
 const base = new URL(source, "https://book.test/");
 return html.replace(/<!--[\s\S]*?-->/g, "").replace(
  /<(tp-timeline|tp-exercise|tp-include)\b([^>]*\bsrc="([^"]+)"[^>]*)>[\s\S]*?<\/\1>/g,
  (_, tag, attributes, src) => {
   const url = new URL(src, base);
   assert.equal(url.origin, base.origin, `Unexpected remote fragment ${src}`);
   const file = url.pathname.slice(1);
   assert.ok(file.startsWith("data/"), `Unexpected fragment ${file}`);
   const content = expand(read("public/" + file).toString(), file, [...chain, source]);
   return `<${tag}${attributes}>${content}</${tag}>`;
  }
 ).replace(/src="(?:\.\.\/)+figures\//g, 'src="figures/');
}
const docs = file => expand(rawDocs(file), "docs/" + file);
const chapters = Array.from(docs("sidebar.html").matchAll(/href="([^"]+\.html)"/g), m => docs(m[1])).join("\n");

test("source matches the downloaded 2024 edition", () => {
 assert.equal(createHash("sha256").update(read("source/book-optgeo.pdf")).digest("hex"), "d5b448892ea85dc7dab7970a460c3223b16026da5b38d3852796e26535c30c60");
});

test("reading edition contains structured text, MathML and local illustrations", () => {
 assert.doesNotMatch(chapters, /printed-page|pages\/page-|MATHPLACE/);
 for (const slug of ["lois","miroirs","lentilles","instruments","fermat"]) {
  const body = docs(slug+".html");
  assert.match(body, /<h2/);
  assert.match(body, /<p[ >]/);
  assert.match(body, /<math /);
 }
 const images = [...chapters.matchAll(/src="(figures\/[^"]+)"/g)];
 assert.equal(images.length,8); // Photos, anatomy, animation and historical images remain.
 for (const [,src] of images) assert.ok(read("public/"+src).length);
 assert.equal([...chapters.matchAll(/<math /g)].length,441);
});

test("the four published TikZ drawings retain their figures and captions", () => {
 const original = read("source/tikz/COURS_fondements.tex").toString();
 const pictures = original.match(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g);
 const figures = [...docs("lois.html").matchAll(/<figure\b[^>]*id="([^"]+)"[^>]*>\s*<tp-tikz\b([^>]*)>([\s\S]*?)<\/tp-tikz>\s*<figcaption\b/g)];
 assert.deepEqual(figures.map(match => match[1]), ["figure-1-1", "figure-1-4", "figure-1-5", "figure-1-6"]);
 const files = ["spectre-electromagnetique.tex", "reflexion.tex", "refraction.tex", "reflexion-totale.tex"];
 const spectrum = read("scripts/tikz/spectre.tex").toString().trim();
 for (const [index, figure] of figures.entries()) {
  const src = figure[2].match(/\bsrc="([^"]+)"/)[1];
  assert.equal(src, "../data/lois/tikz/" + files[index]);
  assert.equal(figure[3].trim(), "", "TikZ source belongs in its external file");
  const code = read("public/data/lois/tikz/" + files[index]).toString();
  assert.ok(code.includes(index === 0 ? spectrum : pictures[index]));
  assert.match(code, /Jimmy Roussel/);
  assert.ok(code.includes("\\tikzset{>=stealth"));
  if (index === 1 || index === 2) assert.match(figure[2], /libraries="decorations.markings"/);
 }
 assert.equal([...rawDocs("lois.html").matchAll(/<tp-tikz\b/g)].length, 4);
 assert.doesNotMatch(rawDocs("lois.html"), /<script[^>]*type="tp\/tikz"/);
});

test("the seven numbered simulations keep their anchors and start with setup instructions and an empty bench", () => {
 const config = JSON.parse(read("index.html").toString().match(/numbering='([^']+)'/)[1]);
 assert.deepEqual(config.simulation, { selector: ".simulation-title", label: "Simulation" });
 assert.match(docs("experiences.html"), /<h1 class="unnumbered">Simulations<\/h1>/);
 assert.match(docs("experiences.html"), /<tp-global-listof selector="\.simulation-title">/);
 const ids = [];
 for (const [,exercise] of chapters.matchAll(/<tp-exercise\b[^>]*>([\s\S]*?)<\/tp-exercise>/g)) {
  const title = exercise.match(/<span class="simulation-title" id="(experience-\d+)"><span data-numbering-caption="">([^<]+)<\/span>/);
  assert.ok(title);
  ids.push(title[1]);
  const context = exercise.match(/<dt>Context<\/dt>\s*<dd>([\s\S]*?)<dt>Questions<\/dt>/)?.[1];
  assert.ok(context, title[1]);
  assert.match(context, /<tp-graph-geometric-optics\b(?=[^>]*\bgrid)(?=[^>]*\bpalette)[^>]*>/);
  const setup = context.replace(/<[^>]+>/g, " ").replace(/\s+/g," ");
  assert.match(setup, /\(\d+, 0\).*\(\d+, 0\)/);
  if (title[1] === "experience-10") {
   assert.match(setup, /source ponctuelle en \(300, 0\).*miroir plan en \(500, 0\)/);
   assert.match(exercise.replace(/<[^>]+>/g, " ").replace(/\s+/g," "), /angles d’incidence.*réflexion.*par rapport à la normale/);
   assert.match(exercise, /reflexion-mesures\.csv/);
   assert.match(exercise, /reflexion-mesures\.solution\.csv/);
  }
  const graph = context.match(/<tp-graph-geometric-optics\b[^>]*>([\s\S]*?)<\/tp-graph-geometric-optics>/)[1];
  const script = graph.match(/<script type="tp\/graph">([^<]+)<\/script>/);
  if (script) {
   const bench = JSON.parse(script[1]);
   assert.ok(bench.title.trim().length > 0);
   assert.deepEqual(bench.nodes, []);
   assert.deepEqual(bench.edges, []);
  } else assert.equal(graph.trim(), "", "No authored objects on the initial bench");
  const questions = [...exercise.matchAll(/<(tp-question|tp-fill-blank-question)\b[^>]*>([\s\S]*?)<\/\1>/g)];
  assert.ok(questions.length > 0, title[1]);
  for (const [, , question] of questions) {
   const prompt = question.match(/<dt>Prompt<\/dt>\s*<dd>([\s\S]*?)<\/dd>/)?.[1];
   assert.ok(prompt?.replace(/<[^>]+>/g, "").trim());
   assert.match(question, /<dt>Solution<\/dt>\s*<dd>\s*\S/);
  }
 }
 assert.deepEqual(ids, [10,11,19,27,30,37,49].map(n => "experience-" + n));
});

test("HTML shell, sidebar and internal destinations agree", () => {
 assert.match(read("index.html").toString(), /<tp-html-multi-pages /);
 assert.doesNotMatch(chapters, /<div[^>]*>\s*<(?:figure\b[^>]*data-series|table\b)/);
 for (const series of ["pdf", "web"])
  assert.ok(docs("liminaires.html").includes(`selector="figure[data-series=${series}] > figcaption"`));
 assert.equal([...docs("sidebar.html").matchAll(/href="[^"]+\.html"/g)].length,10);
 assert.doesNotMatch(chapters,/href="[^"]*\.md(?:#|")/);
 for (const [,file,id] of chapters.matchAll(/href="#\/([^"#]+)(?:#([^"]+))?"/g)) {
  const target = docs(file);
  assert.match(target, /^<h1\b/);
  if(id) assert.ok(target.includes('id="'+decodeURIComponent(id)+'"'),file+'#'+id);
 }
});

test("each reading page starts with a closed local outline", () => {
 for(const [,file] of docs("sidebar.html").matchAll(/href="([^"]+)"/g))
  assert.match(docs(file), /^<h1\b[^>]*>.*?<\/h1>\s*<tp-toc expand-all position="end"><\/tp-toc>/);
});

test("the book declares its counters once and leaves numbering to the reader", () => {
 const config = JSON.parse(read("index.html").toString().match(/numbering='([^']+)'/)[1]);
 assert.equal(config.section.maxLevel,2);
 assert.equal(config["formule-web"].prefix,"W");
 assert.doesNotMatch(chapters,/data-tp-numbering-(?:generated|title|attribute)|<tp-equanum[^>]* number=|<tp-biblio[^>]* label=|<(?:h[12]|figcaption|caption)[^>]*>(?:Figure |Tableau |Annexe )?[AW0-9]+[. ]/);
 assert.match(docs("fermat.html"),/^<h1 data-appendix>/);
 for(const [file,figures,equations,webFigures] of [
  ["lois",7,5,4],["miroirs",13,4,0],["lentilles",11,5,1],
  ["instruments",9,4,0],["fermat",10,5,3]
 ]) {
  const html=docs(file+".html");
  assert.doesNotMatch(html.replace(/<tp-timeline\b[\s\S]*?<\/tp-timeline>/g, ""), /<article\b|<div>/);
  assert.match(html, /^<h1[^>]*>.*?<\/h1>\s*<tp-toc[^>]*><\/tp-toc>[\s\S]*<h2\b/);
  assert.equal([...html.matchAll(/<figure data-series="pdf"/g)].length, figures);
  assert.equal([...html.matchAll(/<figure data-series="web"/g)].length, webFigures);
  assert.equal([...html.matchAll(/<tp-equanum data-series="pdf"/g)].length, equations);
  assert.equal([...html.matchAll(/<tp-equanum /g)].length,[...html.matchAll(/<math [^>]*display="block"/g)].length);
  for(const [,ref] of html.matchAll(/<tp-ref href="[=@]([^"]+)"/g)) assert.ok(html.includes(' ref="'+ref+'"'));
 }
});
test("history uses the published eleven dates in the native player", () => {
 const chapter = docs("lois.html").replace(/\s+/g, " ");
 assert.match(chapter, /<figure data-series="web" id="frise-histoire-optique">\s*<tp-timeline\b[\s\S]*?<\/tp-timeline>\s*<figcaption>Frise chronologique de l’histoire de l’optique\.<\/figcaption>\s*<\/figure>/);
 const player = timelineHtml().replace(/\s+/g, " ");
 assert.match(chapter, /<tp-timeline\b[^>]*\binteractive(?:="")?(?:\s|>)/);
 assert.equal([...player.matchAll(/<dl>\s*<dt>Time<\/dt>/g)].length,11);
 assert.equal([...player.matchAll(/<img /g)].length,11);
 assert.match(player, /href="#\/fermat.html#figure-A-6"/);
 assert.doesNotMatch(docs("lois.html"), /<iframe/);
 const {events}=JSON.parse(read(timelineData));
 assert.deepEqual(events.map(e=>e.start_date.year),[1590,1609,1611,1613,1621,1637,1657,1665,1676,1678,1704]);
 assert.deepEqual(events[0].start_date,{year:1590});
 assert.deepEqual(events[1].end_date,{year:1610});
 assert.match(player, /<time datetime="1590">Vers 1590<\/time>/);
 assert.match(player, /<time datetime="1609">1609<\/time> – <time datetime="1610">1610<\/time>/);
 assert.match(events[6].text.text,/<blockquote>/);
});

test("historical citations have unique linked entries and a dedicated bibliography", () => {
 const section = docs("lois.html").split('id="aspects-historiques"')[1].split('id="notion-de-rayon-lumineux"')[0];
 const entries = [...docs("lois.html").matchAll(/<tp-biblio [^>]*ref="(hist-[^"]+)"[^>]*><a href="https:\/\//g)];
 assert.equal(entries.length,20);
 const keys=new Set(entries.map(m=>m[1]));
 assert.equal(keys.size,20);
 const citations = source => new Set([...source.matchAll(/<tp-ref href="@(hist-[^"]+)"/g)].map(m=>m[1]));
 assert.deepEqual(citations(section.split("</tp-post-it>")[1]),keys);
 assert.deepEqual(citations(section),keys);
 assert.match(docs("references.html"),/tp-global-listof selector="tp-biblio.history-source"/);
 assert.match(rawDocs("lois.html"), /<tp-include\b[^>]*src="\.\.\/data\/lois\/biblio.html"/);
});

test("historical note starts folded beside the heading, with bibliography outside", () => {
 const html=docs("lois.html");
 assert.match(html, /class="history-heading">\s*<h3 id="aspects-historiques">Aspects historiques<\/h3>\s*<tp-post-it heading="Précisions historiques" lite=""/);
 assert.match(html, /<\/p>\s*<tp-post-it class="history-aside"[^>]+>[\s\S]*?<\/tp-post-it>\s*<p>On retiendra/);
 const note=html.match(/<tp-post-it\b[^>]*>([\s\S]*?)<\/tp-post-it>/)[1];
 assert.equal([...note.matchAll(/<p>/g)].length,4);
 assert.match(note, /<tp-ref /);
 assert.doesNotMatch(note, /<tp-biblio/);
});

test("the optics postulate card keeps its heading, statement and numbered equation together", () => {
 const body = docs("lois.html").match(/<tp-card class="optics-definition">([\s\S]*?)<\/tp-card>/)[1];
 assert.match(body, /<dt>header<\/dt>\s*<dd>Postulat de l'optique géométrique<\/dd>/);
 assert.match(body, /<dt>main<\/dt>\s*<dd>\s*<p>La lumière/);
 assert.match(body, /<tp-equanum data-series="web"[^>]*><math display="block"/);
});

test("Fermat in 1657 pairs the original quotation with the local annex figure", () => {
 const event = JSON.parse(read(timelineData)).events.find(e=>e.start_date.year===1657);
 const figure = docs("fermat.html").split('id="figure-A-6"')[1].split("</figure>")[0];
 assert.equal(event.media.url, "../../figures/principe-de-fermat-fermat_stationnaire.svg");
 assert.match(figure, /<tp-tikz[^>]*src="\.\.\/data\/fermat\/tikz\/fermat-stationnaire.tex"/);
 assert.ok(timelineHtml().includes(`src="${event.media.url}"`));
 assert.match(read("public/data/lois/"+event.media.url).toString(), /<svg/);
 assert.match(event.text.text, /<blockquote>.*<\/blockquote>/);
 assert.match(event.text.text, /href="#\/fermat.html#figure-A-6"/);
});


test("external fragments and local resources resolve below a book subdirectory", () => {
 const prefix = "https://book.test/collection/optique/";
 const check = (src, source) => {
  const url = new URL(src, prefix + source);
  if (url.origin !== new URL(prefix).origin) return;
  assert.ok(url.href.startsWith(prefix), `${src} escapes the book directory`);
  assert.ok(read("public/" + url.href.slice(prefix.length)).length, src);
 };
 for (const chapter of ["lois", "miroirs", "lentilles", "instruments", "fermat"])
  for (const [,src] of rawDocs(chapter+".html").matchAll(/<(?:tp-include|tp-exercise|tp-timeline|tp-python|tp-tikz)\b[^>]*src="([^"]+)"/g))
   check(src, "docs/"+chapter+".html");
 for (const file of ["reflexion-exercise.html", "refraction-exercise.html", "frise-histoire-optique.html", "biblio.html"])
  for (const [,src] of read("public/data/lois/"+file).toString().matchAll(/\bsrc="([^"]+)"/g))
   check(src, "data/lois/"+file);
 for (const event of JSON.parse(read(timelineData)).events)
  check(event.media.url, "data/lois/frise-histoire-optique.json");
 assert.match(rawDocs("lois.html"), /<tp-include\b[^>]*eager/);
});


test("all four other chapters load the author's TikZ drawings from local source files", () => {
 const manifest = JSON.parse(read("scripts/tikz/chapters.json"));
 const counts = {miroirs: 14, lentilles: 15, instruments: 8, fermat: 9};
 for (const [chapter, entries] of Object.entries(manifest)) {
  const html = rawDocs(chapter + ".html");
  const diagrams = [...html.matchAll(/<tp-tikz\b([^>]*)>\s*<\/tp-tikz>/g)];
  assert.equal(diagrams.length, counts[chapter]);
  assert.doesNotMatch(html, /\\begin\{tikzpicture\}|type="tp\/tikz"/);
  for (const [image, entry] of Object.entries(entries)) {
   const original = read(`scripts/tikz/originals/${chapter}/${entry.source}`).toString();
   const pictures = original.match(/\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g);
   for (const number of entry.pictures) {
    const suffix = entry.pictures.length > 1 ? `-${number}` : "";
    const file = `${chapter}/tikz/${entry.output}${suffix}.tex`;
    const diagram = diagrams.find(m => m[1].includes(`src="../data/${file}"`));
    assert.ok(diagram, file);
    assert.match(diagram[1], /label="[^"]+"/);
    assert.match(diagram[1], /libraries="[^"]*decorations.markings/);
    const code = read("public/data/" + file).toString();
    assert.ok(code.includes(pictures[number-1].replaceAll("•", "$\\bullet$").replaceAll("\\copyright", "(c)")), file);
    assert.match(code, /Jimmy Roussel/);
    assert.doesNotMatch(code, /\\(?:input|documentclass|usepackage)\b/);
   }
   if (!entry.animation) assert.ok(!html.includes(`src="figures/${image}"`), image);
  }
 }
 assert.match(rawDocs("instruments.html").replace(/\s+/g, " "), /<details>\s*<summary>Voir la construction animée<\/summary>\s*<img[^>]*instruments-lunette_astronomique.gif/);
});
