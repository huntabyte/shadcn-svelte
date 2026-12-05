import path from "node:path";
import { json } from "@sveltejs/kit";
import { registryItemSchema } from "shadcn-svelte/schema";
import { z } from "zod";
import { highlightCode } from "$lib/highlight-code.js";
import {
	DEFAULT_CONFIG,
	MENU_COLORS,
	UI_SDK_DOCS_STYLE,
	getIconLibrary,
	getStyle,
	type IconLibraryName,
	type MenuColorValue,
	type StyleName,
} from "$lib/registry/config.js";
import { blockMeta } from "$lib/registry/registry-block-meta.js";
import {
	transformBlockPath,
	transformDesignSystem,
	transformImportPaths,
} from "$lib/registry/registry-utils.js";
import type { RequestHandler } from "./$types.js";

export interface HighlightedBlock {
	name: string;
	description?: string;
	meta?: Record<string, unknown>;
	type: string;
	files: HighlightedFile[];
	dependencies?: string[];
	registryDependencies?: string[];
}

export interface HighlightedFile {
	type:
		| "registry:file"
		| "registry:page"
		| "registry:ui"
		| "registry:component"
		| "registry:lib"
		| "registry:hook"
		| "registry:theme"
		| "registry:style";
	target: string;
	highlightedContent: string;
}

const highlightedBlockSchema = z.object({
	name: z.string(),
	description: z.string().optional(),
	meta: z.record(z.string(), z.unknown()).optional(),
	type: z.string(),
	dependencies: z.array(z.string()).optional(),
	registryDependencies: z.array(z.string()).optional(),
	files: z.array(
		z.object({
			type: z.enum([
				"registry:file",
				"registry:page",
				"registry:ui",
				"registry:component",
				"registry:lib",
				"registry:hook",
				"registry:theme",
				"registry:style",
			]),
			target: z.string(),
			highlightedContent: z.string(),
		})
	),
});

async function loadItem(
	block: string,
	{
		designSystem,
	}: {
		designSystem: {
			style: StyleName;
			iconLibrary: IconLibraryName;
			menuColor?: MenuColorValue;
		};
	}
): Promise<HighlightedBlock> {
	const sdk = block.startsWith("ui-sdk-");
	const name = sdk ? block.slice("ui-sdk-".length) : block;
	const { default: mod } = sdk
		? await import(
				`../../../../__registry__/json/bases/ui-sdk/styles/${designSystem.style}/${name}.json`
			)
		: await import(`../../../../__registry__/json/styles/${designSystem.style}/${name}.json`);
	const item = registryItemSchema.parse(mod);
	const meta = blockMeta[item.name as keyof typeof blockMeta];
	const files = item.files?.map(async (file) => {
		const lang = path.extname(file.target).slice(1);

		file.content = transformImportPaths(file.content);
		file.content = await transformDesignSystem(file.content, file.target, designSystem);
		const highlightedContent = await highlightCode(file.content, lang);
		let target;
		if (item.type === "registry:ui") {
			target = file.target;
		} else {
			target = transformBlockPath(file.target, file.type);
		}
		return { ...file, highlightedContent, target };
	});

	return highlightedBlockSchema.parse({
		...item,
		files: files ? await Promise.all(files) : [],
		description: meta?.description,
		meta,
		dependencies: sdk ? [...(item.dependencies ?? []), ...(item.devDependencies ?? [])] : undefined,
		registryDependencies: sdk ? item.registryDependencies : undefined,
	});
}

const menuColorValues = MENU_COLORS.map((m) => m.value);

export const GET: RequestHandler = async ({ params, url }) => {
	// Safely access searchParams during prerendering
	let style: string | null = null;
	let iconLibrary: string | null = null;
	let menuColor: string | null = null;
	try {
		style = url.searchParams.get("style");
		iconLibrary = url.searchParams.get("iconLibrary");
		menuColor = url.searchParams.get("menuColor");
	} catch {
		// TODO: Fix prerendering - During prerendering, searchParams is not available
		// Use default values
	}

	const { block } = params;
	const item = await loadItem(block, {
		designSystem: {
			style:
				getStyle((style ?? "") as StyleName)?.name ??
				(block.startsWith("ui-sdk-") ? UI_SDK_DOCS_STYLE : DEFAULT_CONFIG.style),
			iconLibrary:
				getIconLibrary((iconLibrary ?? "") as IconLibraryName)?.name ?? DEFAULT_CONFIG.iconLibrary,
			menuColor: menuColorValues.includes((menuColor ?? "") as MenuColorValue)
				? (menuColor as MenuColorValue)
				: DEFAULT_CONFIG.menuColor,
		},
	});
	return json(item);
};

export const prerender = true;
