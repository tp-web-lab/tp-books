import json
import re
import unittest
from pathlib import Path
from tracer import verified_ids

ROOT = Path(__file__).resolve().parents[1]

class TracerTests(unittest.TestCase):
    def test_arithmetic_examples_have_verified_traces(self):
        manifest = json.loads((ROOT / "manifest.json").read_text())
        enabled = verified_ids(ROOT, manifest)
        for number in range(9, 14):
            self.assertIn(f"1.1.1-{number}", enabled)

    def test_pages_enable_exactly_the_verified_examples(self):
        manifest = json.loads((ROOT / "manifest.json").read_text())
        expected = set(verified_ids(ROOT, manifest))
        found = set()
        for path in (ROOT / "public/docs").glob("*.md"):
            for tag in re.findall(r"<tp-javascript\s[^>]*>", path.read_text()):
                if re.search(r"\stracer(?:\s|>)", tag):
                    found.add(re.search(r'id="example-([^"]+)"', tag)[1])
        self.assertEqual(found, expected)
        self.assertEqual(set(json.loads((ROOT / "reports/tracer-enabled.json").read_text())["ids"]), expected)

    def test_changed_query_invalidates_verification(self):
        manifest = json.loads((ROOT / "manifest.json").read_text())
        example = next(e for e in manifest["examples"] if e["id"] == "1.1.1-9")
        example["query"] += " + 1"
        self.assertNotIn(example["id"], verified_ids(ROOT, manifest))
