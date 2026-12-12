"""Export the four TikZ drawings and reference their files from chapter one."""
import re

FIGURE_IMAGES = (
    "lois-de-descartes-fondements_00001.svg",
    "lois-de-descartes-fondements_00002.svg",
    "lois-de-descartes-fondements_00003.svg",
    "pdf-1.6.png",
)


FIGURE_SOURCES = ('spectre-electromagnetique.tex', 'reflexion.tex', 'refraction.tex', 'reflexion-totale.tex')

def embed_tikz_figures(soup, root):
    sources = root / "source/tikz"
    drawings = re.findall(r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}",
                          (sources / "COURS_fondements.tex").read_text(), re.S)
    # The upstream style file also defines unused macros and print-only packages.
    styles = (sources / "styles_optique.tex").read_bytes().decode("latin-1").splitlines()
    output = root / "public/data/lois/tikz"
    output.mkdir(parents=True, exist_ok=True)
    for filename, source_file, drawing in zip(FIGURE_IMAGES, FIGURE_SOURCES, drawings, strict=True):
        if filename == FIGURE_IMAGES[0]:
            # The web edition and the downloadable archive use different spectra.
            drawing = (root / "scripts/tikz/spectre.tex").read_text().strip()
        image = soup.find("img", src="figures/" + filename)
        diagram = soup.new_tag("tp-tikz", label=image["alt"])
        if image.has_attr("id"):
            diagram["id"] = image["id"]
        if "postaction={decorate}" in drawing:
            diagram["libraries"] = "decorations.markings"
        prefixes = [r"\tikzset{>=stealth"]
        if "[verre]" in drawing:
            prefixes.extend([r"\definecolor{monBleu}{rgb}", r"\tikzset{verre/.style"])
        definitions = [next(line for line in styles if line.startswith(prefix)) for prefix in prefixes]
        (output / source_file).write_text("\n".join(["% Jimmy Roussel, Femto-physique", *definitions, drawing, ""]))
        diagram["src"] = f"../data/lois/tikz/{source_file}"
        image.replace_with(diagram)
