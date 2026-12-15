import path from "node:path";
import process from "node:process";
import { existsSync } from "node:fs";
import * as p from "@clack/prompts";
import color from "picocolors";
import { Command, Option } from "commander";
import { z } from "zod";
import * as cliConfig from "../../utils/config/index.js";
import * as registry from "../../utils/registry/index.js";
import { COMPONENT_BASES } from "../../constants.js";
import { addRegistryItems } from "../../utils/add-registry-items.js";
import { highlight } from "../../utils/colors.js";
import { ConfigError, error } from "../../utils/errors.js";
import { getEnvProxy } from "../../utils/get-env-proxy.js";
import { installDependencies } from "../../utils/install-deps.js";
import { checkPreconditions } from "../../utils/preconditions.js";
import { cancel, intro, prettifyList, handleError } from "../../utils/prompt-helpers.js";

const addOptionsSchema = z.object({
	base: z.enum(COMPONENT_BASES).optional(),
	components: z.string().array().optional(),
	yes: z.boolean(),
	all: z.boolean(),
	overwrite: z.boolean(),
	cwd: z.string(),
	deps: z.boolean(),
	depsInstall: z.boolean(),
	proxy: z.string().optional(),
	skipPreflight: z.boolean(),
});

type AddOptions = z.infer<typeof addOptionsSchema>;

export const add = new Command()
	.command("add")
	.description("add components to your project")
	.argument("[components...]", "the components to add or a url to the component")
	.option("-c, --cwd <path>", "the working directory", process.cwd())
	.addOption(
		new Option("-b, --base <name>", "component base for this run").choices(COMPONENT_BASES)
	)
	.addOption(new Option("--no-deps", "skips adding & installing package dependencies").hideHelp())
	.option("--no-deps-install", "add dependencies to package.json without running install")
	.option("--skip-preflight", "ignore preflight checks and continue", false)
	.option("-a, --all", "install all components to your project", false)
	.option("-y, --yes", "skip confirmation prompt", false)
	.option("-o, --overwrite", "overwrite existing files", false)
	.option("--proxy <proxy>", "fetch components from registry using a proxy", getEnvProxy())
	.action(async (components, opts) => {
		try {
			intro();
			const options = addOptionsSchema.parse({ components, ...opts });

			const cwd = path.resolve(options.cwd);

			if (!existsSync(cwd)) {
				throw error(`The path ${color.cyan(cwd)} does not exist. Please try again.`);
			}

			const config = await cliConfig.getConfig(cwd);
			if (!config) {
				throw new ConfigError(
					`Configuration file is missing. Please run ${color.green("init")} to create a ${highlight("components.json")} file.`
				);
			}

			const updatedConfig = checkPreconditions({
				config,
				base: options.base,
				cwd,
				skipPreflight: options.skipPreflight,
			});

			await runAdd(cwd, { ...updatedConfig, base: options.base ?? updatedConfig.base }, options);

			p.outro(`${color.green("Success!")} Components added.`);
		} catch (e) {
			handleError(e);
		}
	});

async function runAdd(cwd: string, config: cliConfig.ResolvedConfig, options: AddOptions) {
	if (options.proxy !== undefined) {
		process.env.HTTP_PROXY = options.proxy;
		p.log.info(`You are using the provided proxy: ${color.green(options.proxy)}`);
	}

	const shadcnIndex = await registry.getRegistryIndexForConfig(config);
	const uiOnly = shadcnIndex.filter((f) => f.type === "registry:ui");

	let selectedComponents = new Set(
		options.all ? uiOnly.map(({ name }) => name) : options.components
	);

	// if the user hasn't passed any components prompt them to select components
	if (selectedComponents.size === 0) {
		const components = await p.multiselect({
			message: `Which ${highlight("components")} would you like to add?`,
			maxItems: 10,
			options: uiOnly.map((item) => {
				let deps = [...(item.registryDependencies ?? [])];
				if (options.deps) {
					deps = deps.concat(item.dependencies ?? []).concat(item.devDependencies ?? []);
				}
				return {
					label: item.name,
					value: item.name,
					hint: deps.length ? `also adds: ${deps.join(", ")}` : undefined,
				};
			}),
		});

		if (p.isCancel(components)) cancel();
		selectedComponents = new Set(components);
	} else {
		const prettyList = prettifyList(Array.from(selectedComponents));
		p.log.step(`Components to install:\n${color.gray(prettyList)}`);
	}

	if (options.yes === false) {
		const proceed = await p.confirm({
			message: `Ready to install ${highlight("components")}${options.deps ? ` and ${highlight("dependencies")}?` : "?"}`,
			initialValue: true,
		});

		if (p.isCancel(proceed) || proceed === false) cancel();
	}

	const result = await addRegistryItems({
		config,
		deps: options.deps,
		overwrite: options.overwrite,
		selectedItems: Array.from(selectedComponents),
	});

	if (options.deps) {
		await installDependencies({
			cwd,
			prompt: options.deps,
			dependencies: Array.from(result.dependencies),
			devDependencies: Array.from(result.devDependencies),
			install: options.depsInstall,
		});
	} else if (result.skippedDeps.size) {
		const prettyList = prettifyList([...result.skippedDeps], 7);
		p.log.warn(
			`Components have been installed ${color.bold(color.red("without"))} the following ${highlight("dependencies")}:\n${color.gray(prettyList)}`
		);
	}
}
