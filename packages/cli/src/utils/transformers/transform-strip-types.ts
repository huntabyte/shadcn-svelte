import { strip } from "@svecosystem/strip-types";
import { walk, type Node } from "estree-walker";
import MagicString from "magic-string";
import { transform as sucraseTransform } from "sucrase";
import { parse as parseSvelte } from "svelte/compiler";
import type { Transformer } from "./index.js";

const CONSECUTIVE_NEWLINE_REGEX = new RegExp(/^\s\s*\n+/gm);

function defaultOptionalClassProp(content: string, filePath: string): string {
	if (!content.includes("$props")) return content;

	const ast = parseSvelte(content, { filename: filePath, modern: true });
	if (!ast.instance) return content;

	const src = new MagicString(content);
	let changed = false;

	walk(ast.instance.content as unknown as Node, {
		enter(node) {
			if (
				node.type !== "VariableDeclarator" ||
				node.id.type !== "ObjectPattern" ||
				node.init?.type !== "CallExpression" ||
				node.init.callee.type !== "Identifier" ||
				node.init.callee.name !== "$props"
			) {
				return;
			}

			for (const prop of node.id.properties) {
				if (prop.type !== "Property" || prop.computed) continue;
				const isClassKey =
					(prop.key.type === "Identifier" && prop.key.name === "class") ||
					(prop.key.type === "Literal" && prop.key.value === "class");
				if (isClassKey && prop.value.type === "Identifier") {
					const end = (prop.value as unknown as { end: number }).end;
					src.appendLeft(end, ' = ""');
					changed = true;
				}
			}
		},
	});

	return changed ? src.toString() : content;
}

export const transformStripTypes: Transformer = async ({ content, filePath }) => {
	if (filePath.endsWith(".svelte")) {
		content = strip(content, { filename: filePath });
		content = defaultOptionalClassProp(content, filePath);
	} else {
		content = sucraseTransform(content, {
			transforms: ["typescript"],
			disableESTransforms: true,
		}).code.trim();
	}

	if (filePath.endsWith(".ts")) {
		filePath = filePath.replace(".ts", ".js");
	}

	// cursed formatting
	content = content.replaceAll(CONSECUTIVE_NEWLINE_REGEX, "\n");

	return { content, filePath };
};
