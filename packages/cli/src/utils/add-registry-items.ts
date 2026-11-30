import path from "node:path";
import { existsSync, promises as fs } from "node:fs";
import * as p from "@clack/prompts";
import merge from "deepmerge";
import color from "picocolors";
import * as registry from "./registry/index.js";
import { highlight } from "./colors.js";
import { shadcnSvelteTailwindCssImport } from "./css.js";
import { getSupportedFontMarkers, type FontMarkerSource } from "./font-markers.js";
import { setupFonts, type Font } from "./fonts.js";
import { silentOutput } from "./node-utils.js";
import { cancel, prettifyList } from "./prompt-helpers.js";
import { transformCss } from "./transform-css.js";
import {
	transform,
	transformFont,
	transformImports,
	transformIcons,
	transformMenu,
	transformRtl,
	transformStripTypes,
} from "./transformers/index.js";
import type { RegistryItem } from "../schema/index.js";
import type { ResolvedConfig } from "./config/index.js";

const STYLE_TYPES = ["registry:style", "registry:theme"];

/**
 * Where an item ends up on disk, relative to the project root.
 *
 * Most items are installed in the directory of their alias, but `utils` is a single file that
 * lives wherever the `utils` alias points, which can be anywhere.
 */
function getItemInstallPath(config: ResolvedConfig, item: RegistryItem) {
	const cwd = config.resolvedPaths.cwd;

	const utilsFile = item.name === "utils" ? item.files?.[0] : undefined;
	if (utilsFile) {
		const filePath = registry.resolveItemFilePath(config, item, utilsFile);
		// the file is written as `.js` when typescript is disabled
		return path.relative(cwd, config.typescript ? filePath : filePath.replace(/\.ts$/, ".js"));
	}

	const aliasDir = registry.getItemAliasDir(config, item.type);
	return path.relative(cwd, path.resolve(aliasDir, item.name));
}

export type ApplyOnly = "theme" | "font";

type AddRegistryItemsProps = {
	selectedItems: string[];
	config: ResolvedConfig;
	overwrite: boolean;
	deps: boolean;
	silent?: boolean;
	only?: ApplyOnly[];
	skipExisting?: boolean;
	forceStylesheet?: boolean;
};

// this logic is shared between the `add` and `init` commands
export async function addRegistryItems(opts: AddRegistryItemsProps) {
	const dependencies = new Set<string>();
	const devDependencies = new Set<string>();
	const skippedDeps = new Set<string>();
	const selectedItems = new Set<string>(opts.selectedItems);
	const tasks: p.Task[] = [];
	const cwd = opts.config.resolvedPaths.cwd;
	const registryUrl = registry.getRegistryUrl(opts.config);
	const fonts: Font[] = [];
	let cssVars = {};
	let css = {};

	const ALL_PARTS = ["theme", "font"] as const;
	// apply the given parts, or all parts if no parts are given
	const applyParts = opts.only?.length ? opts.only : ALL_PARTS;
	const shouldApplyTheme = applyParts.includes("theme");
	const shouldApplyFont = applyParts.includes("font");

	const registryIndex = await registry.getRegistryIndex(registryUrl);
	const resolvedItems = await registry.resolveRegistryItems({
		registryUrl,
		registryIndex,
		items: Array.from(selectedItems),
	});

	const itemsWithContent = await registry.fetchRegistryItems({
		baseUrl: registryUrl,
		items: resolvedItems,
	});

	if (itemsWithContent.length === 0) cancel("Selected items not found.");

	const fontMarkerSources: FontMarkerSource[] = [];
	for (const item of itemsWithContent) {
		if (item.cssVars) {
			fontMarkerSources.push({ cssVars: item.cssVars });
		}
		if (shouldApplyFont && item.type === "registry:font" && item.font) {
			fontMarkerSources.push({ fonts: [{ font: item.font }] });
		}
	}
	const registryFontMarkers = getSupportedFontMarkers(fontMarkerSources);

	// build a list of existing items
	const existingItems: string[] = [];

	for (const item of itemsWithContent) {
		selectedItems.add(item.name);
		for (const regDep of item.registryDependencies ?? []) {
			selectedItems.add(regDep);
		}

		const itemExists = item.files?.some((file) => {
			const filePath = registry.resolveItemFilePath(opts.config, item, file);
			return existsSync(filePath);
		});
		if (itemExists) {
			existingItems.push(item.name);
		}
	}

	// prompt if the user wants to overwrite ALL files or individually
	if (!opts.skipExisting && opts.overwrite === false && existingItems.length > 0) {
		const prettyList = prettifyList(existingItems);
		p.log.warn(
			`The following items ${color.bold(color.yellow("already exist"))}:\n${color.gray(prettyList)}`
		);

		const overwrite = await p.confirm({
			message: `Would you like to ${color.bold(color.red("overwrite"))} all existing files?`,
			active: "Yes, overwrite everything",
			inactive: "No, let me decide individually",
			initialValue: false,
		});

		if (p.isCancel(overwrite)) cancel();

		opts.overwrite = overwrite;
	}

	for (const item of itemsWithContent) {
		if (item.type === "registry:font" && !shouldApplyFont) continue;

		if (opts.skipExisting && existingItems.includes(item.name)) continue;

		// `theme`s and `style`s do the same thing, because why not?
		if (!STYLE_TYPES.includes(item.type)) {
			const aliasDir = registry.getItemAliasDir(opts.config, item.type);
			if (!existsSync(aliasDir)) {
				await fs.mkdir(aliasDir, { recursive: true });
			}

			const itemPath = getItemInstallPath(opts.config, item);

			if (!opts.overwrite && existingItems.includes(item.name)) {
				if (selectedItems.has(item.name)) {
					p.log.warn(`Item ${highlight(item.name)} already exists at ${color.gray(itemPath)}`);

					const overwrite = await p.confirm({
						message: `Would you like to ${color.bold(color.red("overwrite"))} your existing ${highlight(item.name)} ${item.type}?`,
					});
					if (p.isCancel(overwrite)) cancel();
					if (overwrite === false) continue;
				}
			}
		}

		if (opts.deps) {
			item.dependencies?.forEach((dep) => dependencies.add(dep));
			item.devDependencies?.forEach((dep) => devDependencies.add(dep));
		} else {
			item.dependencies?.forEach((dep) => skippedDeps.add(dep));
			item.devDependencies?.forEach((dep) => skippedDeps.add(dep));
		}

		if (item.type === "registry:font") {
			fonts.push({
				name: item.name,
				...item.font,
			});
		}

		tasks.push({
			title:
				item.name === "init"
					? "Setting up shadcn-svelte base configuration"
					: `Adding ${highlight(item.name)}`,
			// @ts-expect-error this is intentional since we don't want to return a string during `init`
			async task() {
				for (const file of item.files ?? []) {
					const filePath = registry.resolveItemFilePath(opts.config, item, file);

					const {
						content,
						dependencies: transformDependencies,
						devDependencies: transformDevDependencies,
						filePath: transformFilePath,
					} = await transform(
						{
							content: file.content,
							filePath: filePath,
							config: opts.config,
							supportedFontMarkers: registryFontMarkers,
						},
						[
							transformImports,
							transformIcons,
							transformMenu,
							transformRtl,
							transformFont,
							transformRtl,
							!opts.config.typescript && transformStripTypes,
						]
					);

					transformDependencies?.forEach((dep) => dependencies.add(dep));
					transformDevDependencies?.forEach((dep) => devDependencies.add(dep));

					const dir = path.parse(transformFilePath).dir;
					if (!existsSync(dir)) {
						await fs.mkdir(dir, { recursive: true });
					}

					await fs.writeFile(transformFilePath, content, "utf8");
				}

				if (shouldApplyTheme) {
					if (item.cssVars) {
						cssVars = merge(cssVars, item.cssVars);
					}
					if (item.css) {
						css = merge(css, item.css);
					}
				}

				if (item.name !== "init") {
					if (STYLE_TYPES.includes(item.type)) {
						const itemPath = path.relative(cwd, opts.config.resolvedPaths.tailwindCss);
						return `${highlight(item.name)} installed at ${color.gray(itemPath)}`;
					}
					const itemPath = getItemInstallPath(opts.config, item);
					return `${highlight(item.name)} installed at ${color.gray(itemPath)}`;
				}
			},
		});
	}

	const output = opts.silent ? silentOutput : process.stdout;

	await p.tasks(tasks, { output });

	const {
		css: fontsCss,
		cssVars: fontsCssVars,
		dependencies: fontsDependencies,
	} = setupFonts(fonts);

	css = merge(css, fontsCss);
	cssVars = merge(cssVars, fontsCssVars);
	fontsDependencies.forEach((dep) => devDependencies.add(dep));

	if (Object.keys(cssVars).length || Object.keys(css).length) {
		css = merge(css, shadcnSvelteTailwindCssImport);
		const cssPath = opts.config.resolvedPaths.tailwindCss;
		const relative = path.relative(cwd, cssPath);

		const cssSource = await fs.readFile(cssPath, "utf8");

		const modifiedCss = transformCss(cssSource, { css, cssVars });

		const isModified = cssSource !== modifiedCss;

		if (isModified) {
			let writeStylesheet = opts.overwrite || opts.forceStylesheet === true;
			if (!writeStylesheet) {
				const overwrite = await p.confirm({
					message: `Updates to your ${highlight(relative)} are required. Existing CSS variables may be ${color.bold(color.red("overwritten"))}. Continue?`,
					initialValue: true,
				});
				if (p.isCancel(overwrite)) cancel();

				writeStylesheet = overwrite;
			}

			await p.tasks(
				[
					{
						title: "Updating stylesheet",
						enabled: writeStylesheet,
						async task() {
							await fs.writeFile(cssPath, modifiedCss, "utf8");

							return `${highlight("Stylesheet")} updated at ${color.dim(relative)}`;
						},
					},
				],
				{ output }
			);
		}
	}

	return {
		skippedDeps,
		dependencies,
		devDependencies,
	};
}
