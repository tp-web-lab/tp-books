"""Keep chapter-one editable activities and generated historical data external."""
from bs4 import BeautifulSoup
from format_html import PageLayout


def externalize_lois(body, root):
    soup = BeautifulSoup(body, "html.parser")
    data = root / "public/data/lois"
    data.mkdir(parents=True, exist_ok=True)
    timeline = soup.find("tp-timeline")
    if timeline:
        (data / "frise-histoire-optique.html").write_text(PageLayout(timeline.decode_contents()).formatted())
        timeline.clear()
        timeline["src"] = "../data/lois/frise-histoire-optique.html"
    entries = soup.select("tp-biblio.history-source")
    if entries:
        (data / "biblio.html").write_text(PageLayout("\n".join(str(entry.extract()) for entry in entries)).formatted())
        soup.append(soup.new_tag("tp-include", attrs={"src": "../data/lois/biblio.html", "eager": ""}))
    # These are authored exercises: adaptation must not replace their questions.
    for number, filename in [(10, "reflexion-exercise.html"), (11, "refraction-exercise.html")]:
        title = soup.find(id=f"experience-{number}")
        if title:
            exercise = title.find_parent("tp-exercise")
            if not (data / filename).is_file():
                raise FileNotFoundError(data / filename)
            exercise.clear()
            exercise["src"] = f"../data/lois/{filename}"
    return str(soup)
