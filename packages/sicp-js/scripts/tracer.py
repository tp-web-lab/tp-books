"""Enable only traces verified against the current source in all three browsers."""
import hashlib
import json
import re
from pathlib import Path


def verified_ids(root, manifest):
    reports = []
    for browser in ("chrome", "firefox", "safari"):
        path = root / "reports" / f"{browser}-tracer.json"
        reports.append({r["id"]: r for r in json.loads(path.read_text())["results"]} if path.exists() else {})
    enabled = []
    for example in manifest["examples"]:
        if not example.get("source"):
            continue
        digest = hashlib.sha256((root / "public/docs" / example["source"]).read_bytes()).hexdigest()
        if all((row := report.get(example["id"], {})).get("passed")
               and row.get("verificationVersion") == 2
               and row.get("sourceHash") == digest
               and row.get("query") == example["query"] for report in reports):
            enabled.append(example["id"])
    return enabled


def apply_tracers(root, manifest):
    enabled = set(verified_ids(root, manifest))
    for path in (root / "public/docs").glob("*.md"):
        text = path.read_text()
        def update(match):
            tag = re.sub(r"\s+tracer(?:=\"[^\"]*\")?", "", match[0])
            identifier = re.search(r'id="example-([^"]+)"', tag)
            if identifier and identifier[1] in enabled:
                tag = tag.replace("<tp-javascript ", "<tp-javascript tracer ", 1)
            return tag
        changed = re.sub(r"<tp-javascript\s[^>]*>", update, text)
        if changed != text:
            path.write_text(changed)
    (root / "reports/tracer-enabled.json").write_text(json.dumps({"ids": sorted(enabled), "count": len(enabled)}, indent=2) + "\n")
    print(f"Enabled {len(enabled)} verified JavaScript tracers")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    apply_tracers(root, json.loads((root / "manifest.json").read_text()))
