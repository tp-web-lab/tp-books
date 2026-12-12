"""Extract the author's diagrams into standalone tp-tikz source files."""
import json
import re

LIBRARIES = "calc,arrows,fadings,decorations.pathreplacing,decorations.markings,patterns,shapes.geometric,circuits.ee.IEC,scopes"
PICTURE = r"\\begin\{tikzpicture\}.*?\\end\{tikzpicture\}"


def decode(path):
    try:
        return path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return path.read_text(encoding="latin-1")


def embed_chapter_tikz(soup, root, slug):
    assets = root / "scripts/tikz"
    entries = json.loads((assets / "chapters.json").read_text())[slug]
    originals = assets / "originals" / slug
    output = root / "public/data" / slug / "tikz"
    output.mkdir(parents=True, exist_ok=True)
    for filename, entry in entries.items():
        image = soup.find("img", src="figures/" + filename)
        if image is None:
            raise ValueError(f"Missing {slug} illustration: {filename}")
        source = decode(originals / entry["source"])
        before, body = source.split(r"\begin{document}", 1)
        pictures = re.findall(PICTURE, body, re.S)
        if slug == "miroirs":
            styles = before[before.index(r"\definecolor"):]
        else:
            styles = decode(originals / "styles_optique.tex")
            # Keep definitions, not document packages or preview configuration.
            styles = styles.split(r"\setlength\PreviewBorder{5pt}", 1)[1]
        local_styles = body.split(r"\begin{tikzpicture}", 1)[0]
        label = image.get("alt", "Schéma optique")
        if label.startswith("style="):
            label = "Miroir sphérique"
        for position, number in enumerate(entry["pictures"]):
            suffix = f"-{number}" if len(entry["pictures"]) > 1 else ""
            name = entry["output"] + suffix + ".tex"
            code = "\n".join([
                "% Jimmy Roussel, Femto-physique",
                f"% Source : {entry['source']}, dessin {number}",
                r"\definecolor{SkyBlue}{cmyk}{0.62,0,0.12,0}",
                styles.strip(), local_styles.strip(), pictures[number - 1], "",
            ]).replace("•", r"$\bullet$").replace(r"\copyright", "(c)")
            (output / name).write_text(code, encoding="utf-8")
            diagram = soup.new_tag("tp-tikz", attrs={
                "src": f"../data/{slug}/tikz/{name}",
                "label": label + (f" — cas {number}" if suffix else ""),
                "libraries": LIBRARIES,
            })
            if position == 0 and image.has_attr("id"):
                diagram["id"] = image["id"]
            image.insert_before(diagram)
        if entry.get("animation"):
            details = soup.new_tag("details")
            summary = soup.new_tag("summary")
            summary.string = "Voir la construction animée"
            details.append(summary)
            image.insert_before(details)
            image.attrs.pop("id", None)
            details.append(image.extract())
        else:
            image.decompose()
