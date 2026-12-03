import fs from "node:fs";
import path from "node:path";
import { parseStyleCss } from "@shadcn-svelte/parity/inject-style-classes";

export function getRegistryStyleMap(registryPath: string, base: string, style: string) {
	const file = `style-${style}.css`;
	const shared = parseStyleCss(fs.readFileSync(path.join(registryPath, "styles", file), "utf8"));
	const override = path.join(registryPath, "bases", base, "styles", file);
	return fs.existsSync(override)
		? { ...shared, ...parseStyleCss(fs.readFileSync(override, "utf8")) }
		: shared;
}
