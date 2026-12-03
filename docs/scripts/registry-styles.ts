import fs from "node:fs";
import path from "node:path";
import { parseStyleCss } from "@shadcn-svelte/parity/inject-style-classes";

import { transformRtlClasses } from "shadcn-svelte/transformers/rtl";

export function getRegistryStyleMap(registryPath: string, base: string, style: string) {
	const file = `style-${style}.css`;
	const shared = parseStyleCss(fs.readFileSync(path.join(registryPath, "styles", file), "utf8"));
	const override = path.join(registryPath, "bases", base, "styles", file);
	const classes = fs.existsSync(override)
		? { ...shared, ...parseStyleCss(fs.readFileSync(override, "utf8")) }
		: shared;
	if (base !== "ui-sdk") return classes;
	return Object.fromEntries(
		Object.entries(classes).map(([token, utilities]) => [token, transformRtlClasses(utilities)])
	);
}
