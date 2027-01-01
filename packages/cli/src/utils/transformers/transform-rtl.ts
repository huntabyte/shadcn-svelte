// !! BROWSER SAFE !!

import MagicString from "magic-string";
import { tsPlugin } from "@sveltejs/acorn-typescript";
import { Parser } from "acorn";
import { walk, type Node } from "estree-walker";
import { parse as parseSvelte } from "svelte/compiler";
import type { Transformer } from "./index.js";

const logicalClasses = new Map([
	["ml", "ms"],
	["mr", "me"],
	["pl", "ps"],
	["pr", "pe"],
	["left", "start"],
	["right", "end"],
	["inset-l", "start"],
	["inset-r", "end"],
	["rounded-tl", "rounded-ss"],
	["rounded-tr", "rounded-se"],
	["rounded-bl", "rounded-es"],
	["rounded-br", "rounded-ee"],
	["rounded-l", "rounded-s"],
	["rounded-r", "rounded-e"],
	["border-l", "border-s"],
	["border-r", "border-e"],
	["scroll-ml", "scroll-ms"],
	["scroll-mr", "scroll-me"],
	["scroll-pl", "scroll-ps"],
	["scroll-pr", "scroll-pe"],
]);

const logicalValues = new Map([
	["text-left", "text-start"],
	["text-right", "text-end"],
	["float-left", "float-start"],
	["float-right", "float-end"],
	["clear-left", "clear-start"],
	["clear-right", "clear-end"],
]);

function splitVariants(token: string): string[] {
	const parts: string[] = [];
	let bracketDepth = 0;
	let start = 0;
	for (let index = 0; index < token.length; index++) {
		const char = token[index];
		if (char === "\\") {
			index++;
		} else if (char === "[" || char === "(") {
			bracketDepth++;
		} else if (char === "]" || char === ")") {
			bracketDepth--;
		} else if (char === ":" && bracketDepth === 0) {
			parts.push(token.slice(start, index));
			start = index + 1;
		}
	}
	parts.push(token.slice(start));
	return parts;
}

export function transformRtlClasses(
	classes: string,
	{ preservePhysicalSides = true }: { preservePhysicalSides?: boolean } = {}
): string {
	const existing = new Set(classes.match(/\S+/g));
	return classes.replace(/\S+/g, (token) => {
		const parts = splitVariants(token);
		const utility = parts.pop()!;
		const variant = parts.length ? `${parts.join(":")}:` : "";
		if (parts.some((part) => part === "ltr" || part === "rtl" || part.includes(":dir("))) {
			return token;
		}

		const physicalSide = /(?:side|placement|swipe-direction)=['"]?(?:left|right)\b/.test(variant);
		if (preservePhysicalSides && physicalSide) return token;

		const leadingImportant = utility.startsWith("!") ? "!" : "";
		const trailingImportant = utility.endsWith("!") ? "!" : "";
		const name = utility.slice(leadingImportant.length, trailingImportant ? -1 : undefined);
		const decorate = (name: string) => `${variant}${leadingImportant}${name}${trailingImportant}`;

		const exact = logicalValues.get(name);
		if (exact) return decorate(exact);

		const logicalSlide = name.replace(
			/^(slide-in-from|slide-out-to)-(left|right)(?=-|$)/,
			(_match, prefix: string, side: string) => `${prefix}-${side === "left" ? "start" : "end"}`
		);
		if (logicalSlide !== name) return decorate(logicalSlide);

		const negative = name.startsWith("-") ? "-" : "";
		const unsigned = name.slice(negative.length);
		for (const [physical, logical] of logicalClasses) {
			if (unsigned.startsWith(`${physical}-`) || unsigned === physical) {
				return decorate(`${negative}${logical}${unsigned.slice(physical.length)}`);
			}
		}

		let mirror: string | undefined;
		if (/^-?translate-x-(?!0$)/.test(name)) {
			mirror = negative ? unsigned : `-${name}`;
		} else if (/^-?(?:space|divide)-x(?:$|-(?!reverse$))/.test(name)) {
			mirror = unsigned.startsWith("space") ? "space-x-reverse" : "divide-x-reverse";
		} else if (/^(?:cursor-[we]-resize|origin-(?:(?:top|bottom)-)?(?:left|right))$/.test(name)) {
			mirror = name.replace(/left|right|(?<=cursor-)[we]/g, (value) =>
				value === "left" ? "right" : value === "right" ? "left" : value === "w" ? "e" : "w"
			);
		}

		if (!mirror) return token;
		const mirrored = `rtl:${decorate(mirror)}`;
		if (existing.has(mirrored)) return token;
		existing.add(mirrored);
		return `${token} ${mirrored}`;
	});
}

type Range = { start: number; end: number };

type ClassAttribute = {
	type: "Attribute";
	name: string;
	value:
		| true
		| { type: string; expression?: Node; start: number; end: number }
		| Array<{
				type: string;
				expression?: Node;
				start: number;
				end: number;
		  }>;
};

function getClassAttribute(node: Node): ClassAttribute | undefined {
	const attribute = node as unknown as ClassAttribute;
	return attribute.type === "Attribute" && attribute.name === "class" ? attribute : undefined;
}

const scriptParser = Parser.extend(tsPlugin());

/** Rewrite literals in class-producing positions, leaving labels, condition tests and CSS values alone. */
export const transformRtl: Transformer = async ({ content, filePath, config }) => {
	if (!config.rtl || !/\.(?:svelte|[cm]?[jt]s)$/.test(filePath)) return {};

	let ast: Node;
	try {
		ast = (
			filePath.endsWith(".svelte")
				? parseSvelte(content, { filename: filePath, modern: true })
				: scriptParser.parse(content, { ecmaVersion: "latest", sourceType: "module" })
		) as Node;
	} catch {
		return {};
	}

	const output = new MagicString(content);
	const visited = new Set<number>();

	function rewrite({ start, end }: Range) {
		if (visited.has(start)) return;
		visited.add(start);
		const original = content.slice(start, end);
		const transformed = transformRtlClasses(original);
		if (transformed !== original) output.overwrite(start, end, transformed);
	}

	function rewriteValue(node: Node | null | undefined) {
		if (!node) return;
		switch (node.type) {
			case "Literal":
				if (typeof node.value === "string" && "start" in node && "end" in node) {
					const { start, end } = node as Node & Range;
					rewrite({ start: start + 1, end: end - 1 });
				}
				break;
			case "TemplateLiteral":
				for (const literal of node.quasis) rewrite(literal as Node & Range);
				for (const expression of node.expressions) rewriteValue(expression);
				break;
			case "ArrayExpression":
				for (const expression of node.elements) rewriteValue(expression);
				break;
			case "ConditionalExpression":
				rewriteValue(node.consequent);
				rewriteValue(node.alternate);
				break;
			case "LogicalExpression":
				if (node.operator !== "&&") rewriteValue(node.left);
				rewriteValue(node.right);
				break;
			case "ObjectExpression":
				for (const property of node.properties) {
					if (property.type === "Property" && typeof property.key === "object") {
						rewriteValue(property.key);
					}
				}
				break;
		}
	}

	function rewriteVariants(node: Node | null | undefined) {
		if (node?.type !== "ObjectExpression") return;
		for (const property of node.properties) {
			if (property.type !== "Property") continue;
			if (property.key.type === "Identifier") {
				if (
					property.key.name === "base" ||
					property.key.name === "class" ||
					property.key.name === "className"
				) {
					rewriteValue(property.value);
				}
				if (property.key.name === "variants" && property.value.type === "ObjectExpression") {
					for (const variant of property.value.properties) {
						if (variant.type !== "Property" || variant.value.type !== "ObjectExpression") continue;
						for (const option of variant.value.properties) {
							if (option.type === "Property") rewriteValue(option.value);
						}
					}
				}
				if (property.key.name === "compoundVariants" && property.value.type === "ArrayExpression") {
					for (const variant of property.value.elements) rewriteVariants(variant);
				}
				continue;
			}
		}
	}

	walk(ast, {
		enter(node) {
			const attribute = getClassAttribute(node);
			if (attribute && attribute.value !== true) {
				for (const value of Array.isArray(attribute.value) ? attribute.value : [attribute.value]) {
					if (value.type === "Text") rewrite(value);
					if (value.type === "ExpressionTag") rewriteValue(value.expression);
				}
			}
			if (node.type !== "CallExpression" || node.callee.type !== "Identifier") return;
			const [first, second] = node.arguments;
			switch (node.callee.name) {
				case "cn":
				case "clsx":
				case "twMerge":
					for (const argument of node.arguments) rewriteValue(argument);
					break;
				case "mergeProps":
					for (const argument of node.arguments) rewriteVariants(argument);
					break;
				case "tv":
					rewriteVariants(first);
					break;
				case "cva":
					rewriteValue(first);
					rewriteVariants(second);
					break;
			}
		},
	});

	return { content: output.toString() };
};
