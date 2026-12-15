// @ts-check
import process from "node:process";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { defineConfig } from "mdsx";
import { codeImport } from "remark-code-import";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import { u } from "unist-builder";
import { visit } from "unist-util-visit";
import { Index } from "./src/__registry__/index.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const jsEngine = createJavaScriptRegexEngine();

export async function createHighlighter() {
	if (!globalThis.__shikiHighlighter) {
		globalThis.__shikiHighlighter = await createHighlighterCore({
			themes: [import("@shikijs/themes/vesper"), import("@shikijs/themes/github-light-default")],
			langs: [
				import("@shikijs/langs/typescript"),
				import("@shikijs/langs/svelte"),
				import("@shikijs/langs/css"),
				import("@shikijs/langs/json"),
				import("@shikijs/langs/bash"),
				import("@shikijs/langs/astro"),
				import("@shikijs/langs/diff"),
				import("@shikijs/langs/toml"),
			],
			engine: jsEngine,
		});
	}
	return globalThis.__shikiHighlighter;
}

/**
 * @typedef {import('mdast').Root} MdastRoot
 * @typedef {import('hast').Root} HastRoot
 * @typedef {import('unified').Transformer<HastRoot, HastRoot>} HastTransformer
 * @typedef {import('unified').Transformer<MdastRoot, MdastRoot>} MdastTransformer
 */

/**
 * @type {import('rehype-pretty-code').Options}
 */
const prettyCodeOptions = {
	theme: {
		dark: "vesper",
		light: "github-light-default",
	},
	keepBackground: false,
	// @ts-expect-error - shh
	getHighlighter: createHighlighter,
	onVisitLine(node) {
		// Prevent lines from collapsing in `display: grid` mode, and allow empty
		// lines to be copy/pasted
		if (node.children.length === 0) {
			node.children = [{ type: "text", value: " " }];
		}
	},
	onVisitHighlightedLine(node) {
		node.properties.className = ["line--highlighted"];
	},
	onVisitHighlightedChars(node) {
		node.properties.className = ["chars--highlighted"];
	},
};

export const mdsxConfig = defineConfig({
	extensions: [".md"],
	remarkPlugins: [remarkGfm, codeImport, remarkRemovePrettierIgnore],
	rehypePlugins: [
		rehypeSlug,
		rehypeComponentExample,
		rehypePreData,
		[rehypePrettyCode, prettyCodeOptions],

		rehypeHandleMetadata,
	],
	blueprints: {
		default: {
			path: resolve(__dirname, "./src/lib/components/mdsx/blueprint.svelte"),
		},
	},
});

/**
 * Removes `<!-- prettier-ignore -->` and `// prettier-ignore` from code blocks
 * before they are converted to HTML for syntax highlighting.
 *
 * We do this because sometimes we want to force a line break in code blocks, but
 * prettier removes them, however, we don't want to include the ignore statement
 * in the final code block.
 *
 * One caveat is that if you did want to include the ignore statement in the final
 * code block, you'd have to do some hacky stuff like including it in the comment
 * itself and checking for it in the code block, but that's not something we need
 * at the moment.
 *
 * @returns {MdastTransformer} - Unified Transformer
 */
function remarkRemovePrettierIgnore() {
	return async (tree) => {
		visit(tree, "code", (node) => {
			node.value = node.value
				.replaceAll("<!-- prettier-ignore -->\n", "")
				.replaceAll("// prettier-ignore\n", "");
		});
	};
}

/**
 * @returns {HastTransformer} - Unified Transformer
 */
function rehypePreData() {
	return (tree) => {
		visit(tree, (node) => {
			if (node?.type === "element" && node?.tagName === "pre") {
				const [codeEl] = node.children;
				if (codeEl.type !== "element") return;
				if (codeEl.tagName !== "code") return;

				if (
					codeEl.data &&
					"meta" in codeEl.data &&
					codeEl.data.meta &&
					typeof codeEl.data.meta === "string"
				) {
					// Extract event from meta and pass it down the tree.
					const regex = /event="([^"]*)"/;
					const match = codeEl.data?.meta.match(regex);
					if (match) {
						// @ts-expect-error - this is fine
						node.__event__ = match ? match[1] : null;
						codeEl.data.meta = codeEl.data.meta.replace(regex, "");
					}
				}

				// @ts-expect-error - this is fine
				node.__rawString__ = codeEl.children?.[0].value;
				// @ts-expect-error - this is fine
				node.__src__ = node.properties?.__src__;
				// @ts-expect-error - this is fine
				node.__style__ = node.properties?.__style__;
			}
		});
	};
}

/**
 *
 * @returns {HastTransformer} - Unified Transformer
 */
export function rehypeComponentExample() {
	return async (tree) => {
		const highlighter = await createHighlighter();
		const nameRegex = /name="([^"]+)"/;
		const titleRegex = /title="([^"]+)"/;
		visit(tree, (node, index, parent) => {
			if (
				node?.type === "raw" &&
				(node?.value?.startsWith("<ComponentPreview") ||
					node?.value?.startsWith("<ComponentSource"))
			) {
				const match = node.value.match(nameRegex);
				const name = match ? match[1] : null;
				const titleMatch = node.value.match(titleRegex);
				const title = titleMatch ? titleMatch[1] : null;

				if (!name || /\bhideCode\b/.test(node.value)) return null;

				try {
					const uiSdkExample = name.match(/^ui-sdk-([a-z0-9-]+)$/);
					let src;
					if (uiSdkExample) {
						src = `src/lib/registry/bases/ui-sdk/examples/${uiSdkExample[1]}.svelte`;
					} else {
						// @ts-expect-error - this is fine
						src = Index[name]?.files?.[0]?.replace("/lib/", "/src/lib/");
					}
					if (!src) return;

					const sourceCode = getPreviewSource(src);
					if (!sourceCode) return;

					const meta = title
						? {
								meta: `title="${title}" showLineNumbers`,
							}
						: {
								meta: `showLineNumbers`,
							};

					const sourceCodeNode = u("element", {
						tagName: "pre",
						properties: {
							__src__: src,
							className: ["code"],
						},
						children: [
							u("element", {
								tagName: "code",
								properties: {
									className: [`language-svelte`],
								},
								attributes: {},
								data: meta,
								children: [
									{
										type: "text",
										value: sourceCode.replace(/^\n+/, ""),
									},
								],
							}),
						],
					});
					if (!index) return;
					if (node.value.startsWith("<ComponentPreview")) {
						// Keep collapsed examples cheap to mount. The full highlighted source
						// remains in the children snippet for View Code.
						const excerpt = sourceCode.trimStart().split("\n", 3).join("\n");
						const lines = highlighter
							.codeToTokensWithThemes(excerpt, {
								lang: "svelte",
								themes: { light: "github-light-default", dark: "vesper" },
							})
							.map((line) =>
								line.map((token) => ({
									text: token.content,
									light: token.variants.light?.color,
									dark: token.variants.dark?.color,
								}))
							);
						const attribute = JSON.stringify({ lines, path: src.replace(/^\.\.\//, "") })
							.replaceAll("<", "\\u003c")
							.replaceAll(">", "\\u003e");
						node.value = node.value.replace(
							"<ComponentPreview",
							`<ComponentPreview sourcePreview={${attribute}}`
						);
					}
					// @ts-expect-error - this is fine
					parent?.children.splice(index + 1, 0, sourceCodeNode);
				} catch (e) {
					console.error(e);
				}
			}
		});
	};
}

/**
 * Adds `data-metadata` to `<figure>` elements that contain a `<figcaption>`.
 * We use this to style elements within the `<figure>` differently if a `<figcaption>`
 * is present.
 *
 * @returns {HastTransformer} - Unified Transformer
 */
function rehypeHandleMetadata() {
	return async (tree) => {
		visit(tree, (node) => {
			if (node?.type === "element" && node?.tagName === "figure") {
				if (!("data-rehype-pretty-code-figure" in node.properties)) {
					return;
				}

				const preElement = node.children.at(-1);
				if (preElement && "tagName" in preElement && preElement.tagName !== "pre") {
					return;
				}

				const firstChild = node.children.at(0);

				if (firstChild && "tagName" in firstChild && firstChild.tagName === "figcaption") {
					node.properties["data-metadata"] = "";
					const lastChild = node.children.at(-1);
					if (lastChild && "properties" in lastChild) {
						lastChild.properties["data-metadata"] = "";
					}
				}
			}
		});
	};
}

/** @param {string} src */
export function getPreviewSource(src) {
	const sourceCode = getComponentSourceFileContent(src);
	if (!sourceCode) return null;
	return sourceCode
		.replace(
			/^\s*import \{ useRtlPreviewLocale \} from "\$lib\/registry\/rtl-preview-locale\.js";\n/m,
			"\n"
		)
		.replace(
			"const locale = useRtlPreviewLocale();",
			'const locale = (): "en" | "ar" | "he" => "ar";'
		)
		.replaceAll(/\$lib\/registry\/bases\/(bits-ui|ui-sdk)\//g, "$lib/components/")
		.replaceAll("$lib/registry/", "$lib/components/")
		.replaceAll(
			/\$lib\/components\/forms\/(formsnap|formisch|tanstack)\//g,
			"$lib/components/ui/form/"
		);
}

function getComponentSourceFileContent(src = "") {
	const newSrc = src.replace("../", "./");
	if (!newSrc) return null;

	// Read the source file.
	const filePath = join(process.cwd(), newSrc);

	return readFileSync(filePath, "utf-8").trim();
}
