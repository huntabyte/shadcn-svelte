import fs from "node:fs";
import path from "node:path";
import * as acorn from "acorn";
import * as svelte from "svelte/compiler";
import { tsPlugin } from "@sveltejs/acorn-typescript";
import { walk, type Node } from "estree-walker";
import { registryItemSchema, type Registry } from "shadcn-svelte/schema";
import { fonts } from "../src/lib/registry/fonts.js";

export const DEFAULT_REGISTRY_BASE = "bits-ui";
export const REGISTRY_BASES = [DEFAULT_REGISTRY_BASE, "ui-sdk"] as const;

export type RegistryBase = (typeof REGISTRY_BASES)[number];
const REGISTRY_BASE_IMPORT = "$lib/registry/bases/";

const tsParser = acorn.Parser.extend(tsPlugin());

type RegistryItems = Registry["items"];
type RegistryItemFiles = Registry["items"][number]["files"];

export async function buildRegistry(
	base: RegistryBase = DEFAULT_REGISTRY_BASE
): Promise<RegistryItems> {
	const registryRootPath = path.resolve("src", "lib", "registry", "bases", base);

	const paths = {
		ui: path.resolve(registryRootPath, "ui"),
		examples: path.resolve(registryRootPath, "examples"),
		blocks: path.resolve(registryRootPath, "blocks"),
		hooks: path.resolve(registryRootPath, "hooks"),
		lib: path.resolve(registryRootPath, "lib"),
	};

	return (
		await Promise.all([
			crawlUI(paths.ui, base),
			fs.existsSync(paths.examples) ? crawlExamples(paths.examples) : [],
			fs.existsSync(paths.blocks) ? crawlBlocks(paths.blocks) : [],
			fs.existsSync(paths.hooks) ? crawlHooks(paths.hooks) : [],
			fs.existsSync(paths.lib) ? crawlLib(paths.lib) : [],
			base === DEFAULT_REGISTRY_BASE ? assembleFonts() : [],
		])
	).flat();
}

async function crawlUI(rootPath: string, base: RegistryBase): Promise<RegistryItems> {
	const dir = fs.readdirSync(rootPath, {
		recursive: true,
		withFileTypes: true,
	});
	const dirs = dir.filter((dirent) => dirent.isDirectory());
	return Promise.all(
		dirs.map((dirent) => buildUIRegistry(path.resolve(rootPath, dirent.name), dirent.name, base))
	);
}

async function buildUIRegistry(
	componentPath: string,
	componentName: string,
	base: RegistryBase
): Promise<RegistryItems[number]> {
	const dir = fs.readdirSync(componentPath, {
		withFileTypes: true,
	});

	const fileEntries = dir.filter((d) => d.isFile());
	const registryDependencies = new Set<string>();

	let meta: Partial<RegistryItems[number]> = {};
	let usesUiSdk = false;
	const files: RegistryItemFiles = [];

	await Promise.all(
		fileEntries.map(async (dirent) => {
			const filepath = path.join(componentPath, dirent.name);
			const relativePath = path.relative(process.cwd(), filepath);
			const source = fs.readFileSync(filepath, { encoding: "utf8" });

			if (dirent.name === "meta.json") {
				meta = registryItemSchema.parse(JSON.parse(source));
				// dependencies that can't be inferred from imports (e.g. a hook used alongside the component)
				meta.registryDependencies?.forEach((dep) => registryDependencies.add(dep));
				return;
			}

			files.push({ path: relativePath, type: "registry:file" });
			usesUiSdk ||= source.includes('"@ui-sdk/svelte');

			const deps = await getFileDependencies(filepath, source);
			if (!deps) return;
			deps.registryDependencies.forEach((dep) => registryDependencies.add(dep));
		})
	);

	return {
		...meta,
		...(base === "ui-sdk" && usesUiSdk ? { css: { "@layer ui-sdk": {}, ...meta.css } } : {}),
		type: "registry:ui",
		files,
		name: componentName,
		registryDependencies: Array.from(registryDependencies),
	} satisfies RegistryItems[number];
}

async function crawlExamples(rootPath: string): Promise<RegistryItems> {
	const dir = fs.readdirSync(rootPath, { withFileTypes: true });
	const files = dir.filter((d) => d.name.endsWith(".svelte") && d.isFile());
	return Promise.all(
		files.map(async (dirent) => {
			const [name] = dirent.name.split(".svelte");
			const filepath = path.join(rootPath, dirent.name);
			const source = fs.readFileSync(filepath, { encoding: "utf8" });
			const relativePath = path.relative(process.cwd(), filepath);
			const { registryDependencies } = await getFileDependencies(filepath, source);
			return {
				name,
				type: "registry:example" as const,
				files: [{ path: relativePath, type: "registry:component" as const }],
				registryDependencies: Array.from(registryDependencies),
			};
		})
	);
}

async function buildBlockRegistry(
	blockPath: string,
	blockName: string
): Promise<RegistryItems[number]> {
	const dir = fs.readdirSync(blockPath, {
		withFileTypes: true,
		recursive: true,
	});
	const registryDependencies = new Set<string>();

	const pagesNames = ["+page.svelte"];
	const fileNames = ["data.json", "data.ts"];
	const fileEntries = dir.filter((d) => d.isFile());

	const files = await Promise.all(
		fileEntries.map(async (dirent) => {
			const isPage = pagesNames.includes(dirent.name);
			const isFile = fileNames.includes(dirent.name);
			const type = isPage || isFile ? "registry:page" : "registry:component";

			// TODO: fix
			const compPath =
				isPage || isFile ? dirent.name : path.join(path.basename(dirent.parentPath), dirent.name);
			const filepath = path.join(blockPath, compPath);
			const relativePath = path.relative(process.cwd(), filepath);
			const source = fs.readFileSync(filepath, { encoding: "utf8" });

			const deps = await getFileDependencies(filepath, source);
			if (deps) deps.registryDependencies.forEach((dep) => registryDependencies.add(dep));

			return { path: relativePath, type } satisfies RegistryItemFiles[number];
		})
	);

	return {
		type: "registry:block",
		files,
		name: blockName,
		registryDependencies: Array.from(registryDependencies),
	} satisfies RegistryItems[number];
}

async function crawlBlocks(rootPath: string): Promise<RegistryItems> {
	const dir = fs.readdirSync(rootPath, { withFileTypes: true });
	return Promise.all(
		dir.map(async (dirent) => {
			const filepath = path.join(rootPath, dirent.name);
			if (!dirent.isFile()) {
				return buildBlockRegistry(filepath, dirent.name);
			}
			if (!dirent.name.endsWith(".svelte")) return null;

			const [name] = dirent.name.split(".svelte");
			const source = fs.readFileSync(filepath, { encoding: "utf8" });
			const relativePath = path.relative(process.cwd(), filepath);
			const { registryDependencies } = await getFileDependencies(filepath, source);
			return {
				name,
				type: "registry:block" as const,
				files: [{ path: relativePath, type: "registry:component" as const }],
				registryDependencies: Array.from(registryDependencies),
			};
		})
	).then((results) => results.filter((r) => r !== null));
}

async function crawlLib(rootPath: string): Promise<RegistryItems> {
	const dir = fs.readdirSync(rootPath, { withFileTypes: true });
	const files = dir.filter((d) => d.isFile());
	return Promise.all(
		files.map(async (dirent) => {
			const [name] = dirent.name.split(".ts");
			const filepath = path.join(rootPath, dirent.name);
			const source = fs.readFileSync(filepath, { encoding: "utf8" });
			const relativePath = path.relative(process.cwd(), filepath);
			const { registryDependencies } = await getFileDependencies(filepath, source);
			return {
				name,
				type: "registry:lib" as const,
				files: [{ path: relativePath, type: "registry:lib" as const }],
				registryDependencies: Array.from(registryDependencies),
			};
		})
	);
}

async function assembleFonts(): Promise<RegistryItems> {
	const items: RegistryItems = [];

	for (const font of fonts) {
		items.push({
			name: `font-${font.name.replace("font-", "")}`,
			type: "registry:font",
			font: font.font,
			files: [],
			registryDependencies: [],
		});
	}

	return items;
}

async function crawlHooks(rootPath: string): Promise<RegistryItems> {
	const dir = fs.readdirSync(rootPath, { withFileTypes: true });
	const files = dir.filter((d) => d.isFile());
	return Promise.all(
		files.map(async (dirent) => {
			const [name] = dirent.name.split(".svelte.ts");
			const filepath = path.join(rootPath, dirent.name);
			const source = fs.readFileSync(filepath, { encoding: "utf8" });
			const relativePath = path.relative(process.cwd(), filepath);
			const { registryDependencies } = await getFileDependencies(filepath, source);
			return {
				name,
				type: "registry:hook" as const,
				files: [{ path: relativePath, type: "registry:hook" as const }],
				registryDependencies: Array.from(registryDependencies),
			};
		})
	);
}

async function getFileDependencies(
	filename: string,
	content: string
): Promise<{ registryDependencies: Set<string> }> {
	let ast: unknown;
	let moduleAst: unknown;

	if (filename.endsWith(".svelte")) {
		const { code } = await svelte.preprocess(content, [], { filename });
		const result = svelte.parse(code, { filename });
		ast = result.instance;
		if (result.module) {
			moduleAst = result.module;
		}
	} else {
		ast = tsParser.parse(content, {
			ecmaVersion: "latest",
			sourceType: "module",
		});
	}

	const registryDependencies = new Set<string>();

	const enter = (node: Node) => {
		if (node.type === "ImportDeclaration") {
			const source = node.source.value as string;

			if (!source.startsWith(REGISTRY_BASE_IMPORT)) return;
			const [, group, entry] = source.slice(REGISTRY_BASE_IMPORT.length).split("/");
			if (!entry) return;

			if (group === "ui") {
				registryDependencies.add(entry);
			} else if (group === "lib" || group === "hooks") {
				registryDependencies.add(entry.split(".")[0]);
			}
		}
	};

	// @ts-expect-error yea, stfu
	walk(ast, { enter });

	if (moduleAst) {
		// @ts-expect-error yea, stfu x2
		walk(moduleAst, { enter });
	}

	return { registryDependencies };
}
