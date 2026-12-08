import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url));
const docs = (file) => read("public/docs/" + file).toString();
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
 assert.equal(images.length,53);
 for (const [,src] of images) assert.ok(read("public/"+src).length);
 assert.equal([...chapters.matchAll(/<math /g)].length,441);
});

test("each experiment links to an embedded bench with a solution hint", () => {
 assert.match(docs("experiences.html"), /<tp-global-listof selector="\.optics-lab">/);
 const labs = [...chapters.matchAll(/<section class="optics-lab" id="experience-\d+">([\s\S]*?)<\/section>/g)];
 assert.equal(labs.length,7);
 for (const [,section] of labs) {
  assert.match(section, /<h3 data-numbering-caption/);
  const bench = JSON.parse(section.split('<script type="tp/graph">')[1].split("</script>")[0]);
  assert.ok(bench.nodes.length>=2);
  assert.match(section, /Piste de vérification/);
 }
});

test("HTML shell, sidebar and internal destinations agree", () => {
 assert.match(read("index.html").toString(), /<tp-html-multi-pages /);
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
  ["lois",7,5,3],["miroirs",13,4,0],["lentilles",11,5,1],
  ["instruments",9,4,0],["fermat",10,5,3]
 ]) {
  const html=docs(file+".html");
  assert.equal([...html.matchAll(/<figure data-series="pdf"/g)].length, figures);
  assert.equal([...html.matchAll(/<figure data-series="web"/g)].length, webFigures);
  assert.equal([...html.matchAll(/<tp-equanum data-series="pdf"/g)].length, equations);
  assert.equal([...html.matchAll(/<tp-equanum /g)].length,[...html.matchAll(/<math [^>]*display="block"/g)].length);
  for(const [,ref] of html.matchAll(/<tp-ref href="[=@]([^"]+)"/g)) assert.ok(html.includes(' ref="'+ref+'"'));
 }
});
test("history uses the published eleven dates in the native player", () => {
 const player = docs("lois.html").match(/<tp-timeline [^>]*interactive=""[^>]*>([\s\S]*?)<\/tp-timeline>/)[1];
 assert.equal([...player.matchAll(/<dl><dt>Time<\/dt>/g)].length,11);
 assert.equal([...player.matchAll(/<img /g)].length,11);
 assert.match(player, /href="#\/fermat.html#figure-A-6"/);
 assert.doesNotMatch(docs("lois.html"), /<iframe/);
 const {events}=JSON.parse(read("public/data/optics-timeline.json"));
 assert.deepEqual(events.map(e=>e.start_date.year),[1590,1609,1611,1613,1621,1637,1657,1665,1676,1678,1704]);
 assert.deepEqual(events[0].start_date,{year:1590});
 assert.deepEqual(events[1].end_date,{year:1610});
 assert.match(player, /<time datetime="1590">Vers 1590<\/time>/);
 assert.match(player, /<time datetime="1609">1609<\/time> – <time datetime="1610">1610<\/time>/);
 assert.match(events[6].text.text,/<blockquote>/);
});

test("historical citations have unique linked entries and a dedicated bibliography", () => {
 const section = docs("lois.html").split('id="aspects-historiques"')[1].split('id="notion-de-rayon-lumineux"')[0];
 const entries = [...section.matchAll(/<tp-biblio [^>]*ref="(hist-[^"]+)"[^>]*><a href="https:\/\//g)];
 assert.equal(entries.length,17);
 const keys=new Set(entries.map(m=>m[1]));
 assert.equal(keys.size,17);
 const citations = source => new Set([...source.matchAll(/<tp-ref href="@(hist-[^"]+)"/g)].map(m=>m[1]));
 assert.deepEqual(citations(section.split("</tp-post-it>")[1]),keys);
 assert.deepEqual(citations(section),keys);
 assert.match(docs("references.html"),/tp-global-listof selector="tp-biblio.history-source"/);
});

test("historical note starts folded beside the heading, with bibliography outside", () => {
 const html=docs("lois.html");
 assert.match(html, /class="history-heading"><h3 id="aspects-historiques">Aspects historiques<\/h3><div class="history-pin"><tp-post-it heading="Précisions historiques de TP Books" lite=""/);
 const note=html.match(/<tp-post-it\b[^>]*>([\s\S]*?)<\/tp-post-it>/)[1];
 assert.equal([...note.matchAll(/<p>/g)].length,4);
 assert.match(note, /<tp-ref /);
 assert.doesNotMatch(note, /<tp-biblio/);
});

test("the optics postulate card keeps its heading, statement and numbered equation together", () => {
 const body = docs("lois.html").match(/<tp-card class="optics-postulate">([\s\S]*?)<\/tp-card>/)[1];
 assert.match(body, /<dt>header<\/dt><dd><h4>Postulat de l'optique géométrique<\/h4><\/dd>/);
 assert.match(body, /<dt>main<\/dt><dd>\s*<p>La lumière/);
 assert.match(body, /<tp-equanum data-series="web"[^>]*><math display="block"/);
});

test("Fermat in 1657 pairs the original quotation with the local annex figure", () => {
 const event = JSON.parse(read("public/data/optics-timeline.json")).events.find(e=>e.start_date.year===1657);
 const figure = docs("fermat.html").split('id="figure-A-6"')[1].split("</figure>")[0];
 assert.equal(event.media.url, "../"+figure.match(/src="([^"]+)"/)[1]);
 assert.match(read("public/data/"+event.media.url).toString(), /<svg/);
 assert.match(event.text.text, /<blockquote>.*<\/blockquote>/);
 assert.match(event.text.text, /href="#\/fermat.html#figure-A-6"/);
});
