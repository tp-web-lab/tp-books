import { existsSync, readFileSync } from "node:fs";
/** Keep complete campaigns intact; overlay newer targeted checks in the current audit. */
export function readBrowserRecords(root, prefix, suffix) {
	const read = (name) => {
		const path = new URL(name, root);
		if (!existsSync(path)) return [];
		const data = JSON.parse(readFileSync(path, "utf8"));
		return Array.isArray(data) ? data : (data.results ?? []);
	};
	const records = read(prefix + suffix + ".json");
	for (const next of read(prefix + suffix + "-targeted.json")) {
		const index = records.findIndex(
			(r) => (r.id ?? r.number) === (next.id ?? next.number),
		);
		if (index < 0) records.push(next);
		else if (Date.parse(next.checkedAt) > Date.parse(records[index].checkedAt))
			records[index] = next;
	}
	return records;
}
