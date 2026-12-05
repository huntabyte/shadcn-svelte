import { aiElements, forms, installation, migration, utils } from "$content/index.js";
import {
	COMPONENTS_PATH,
	getComponentBaseHref,
	getComponentDocBase,
	getListedComponentDocs,
	isComponentDocPage,
	UI_SDK_DOCS_PATH,
} from "$lib/component-docs.js";
import type { Component } from "svelte";

export type NavItem = {
	title: string;
	href?: string;
	disabled?: boolean;
	external?: boolean;
	label?: string;
	icon?: Component;
};

export type SidebarNavItem = NavItem & {
	items: SidebarNavItem[];
};

export type NavItemWithChildren = NavItem & {
	items: NavItemWithChildren[];
};

const PAGES_NEW = ["/docs/components/trace", "/docs/components/code-block"];

export const PAGES_UPDATED: string[] = [];

export function isNewPage(href?: string | null) {
	if (!href) return false;
	const sdkPrefix = `${UI_SDK_DOCS_PATH}/`;
	const canonicalHref = href.startsWith(sdkPrefix)
		? `${COMPONENTS_PATH}/${href.slice(sdkPrefix.length)}`
		: href;
	return PAGES_NEW.includes(canonicalHref);
}

function generateSectionsNav(): SidebarNavItem[] {
	const sectionsNavItems: SidebarNavItem[] = [
		{
			title: "Get Started",
			href: "/docs",
			items: [],
		},
		{
			title: "Components",
			href: "/docs/components",
			items: [],
		},
		{
			title: "AI Elements",
			href: "/docs/ai-elements",
			items: [],
		} /*
		{
			title: "Directory",
			href: "/docs/directory",
			items: [],
		},
		{
			title: "MCP Server",
			href: "/docs/mcp",
			items: [],
		},
		{
			title: "Forms",
			href: "/docs/forms",
			items: [],
			},*/,
		{
			title: "Typeset",
			href: "/docs/typeset",
			items: [],
		},
		{
			title: "Skills",
			href: "/docs/skills",
			items: [],
		},
		{
			title: "Changelog",
			href: "/docs/changelog",
			items: [],
		},
	];

	return sectionsNavItems;
}

function generateGetStartedNav(): SidebarNavItem[] {
	const getStartedNavItems: SidebarNavItem[] = [
		{
			title: "Installation",
			href: "/docs/installation",
			items: [],
		},
		{
			title: "components.json",
			href: "/docs/components-json",
			items: [],
		},
		{
			title: "Theming",
			href: "/docs/theming",
			items: [],
		},
		{
			title: "Typeset",
			href: "/docs/typeset",
			items: [],
		},
		{
			title: "Dark Mode",
			href: "/docs/dark-mode",
			items: [],
		},
		{
			title: "RTL",
			href: "/docs/rtl",
			items: [],
		},
		{
			title: "CLI",
			href: "/docs/cli",
			items: [],
		},
		{
			title: "Skills",
			href: "/docs/skills",
			items: [],
		},
		{
			title: "JavaScript",
			href: "/docs/javascript",
			items: [],
		},
		// {
		// 	title: "Blocks",
		// 	href: "/docs/blocks",
		// 	items: [],
		// },
		{
			title: "Figma",
			href: "/docs/figma",
			items: [],
		},
		{
			title: "llms.txt",
			href: "/llms.txt",
			items: [],
		},
		{
			title: "Legacy Docs",
			href: "/docs/legacy",
			items: [],
		},
	];

	return getStartedNavItems;
}

const INSTALL_ORDER = ["SvelteKit", "Vite", "Astro", "Manual Installation"];

function generateInstallationNav(): SidebarNavItem[] {
	const installationNavItems: SidebarNavItem[] = [];

	const index = installation.find((doc) => doc.title === "Installation");
	if (index) {
		installationNavItems.push({
			title: index.title,
			href: `/docs/installation`,
			items: [],
		});
	}

	for (const doc of installation) {
		installationNavItems.push({
			title: doc.title,
			href: `/docs/installation/${doc.slug}`,
			items: [],
		});
	}

	return installationNavItems.sort((a, b) => {
		const aIndex = INSTALL_ORDER.indexOf(a.title);
		const bIndex = INSTALL_ORDER.indexOf(b.title);
		return aIndex - bIndex;
	});
}

function generateComponentsNav(): SidebarNavItem[] {
	return getListedComponentDocs().map((doc) => ({
		title: doc.title,
		href: `/docs/${doc.path}`,
		items: [],
	}));
}

function generateDarkModeNav(): SidebarNavItem[] {
	const darkModeNavItems: SidebarNavItem[] = [
		{
			title: "Svelte",
			href: "/docs/dark-mode/svelte",
			items: [],
		},
		{
			title: "Astro",
			href: "/docs/dark-mode/astro",
			items: [],
		},
	];

	return darkModeNavItems;
}

function generateAiElementsNav(): SidebarNavItem[] {
	const aiElementsNavItems: SidebarNavItem[] = [
		{
			title: "Introduction",
			href: "/docs/ai-elements",
			items: [],
		},
	];

	const sorted = [...aiElements]
		.filter((doc) => doc.path !== "ai-elements")
		.sort((a, b) => a.title.localeCompare(b.title));

	for (const doc of sorted) {
		aiElementsNavItems.push({
			title: doc.title,
			href: `/docs/${doc.path}`,
			items: [],
		});
	}

	return aiElementsNavItems;
}

function generateUtilsNav(): SidebarNavItem[] {
	const utilsNavItems: SidebarNavItem[] = [];

	const sorted = [...utils].sort((a, b) => a.title.localeCompare(b.title));

	for (const doc of sorted) {
		utilsNavItems.push({
			title: doc.title,
			href: `/docs/utils/${doc.slug}`,
			items: [],
		});
	}

	return utilsNavItems;
}

function generateRegistryNav(): SidebarNavItem[] {
	const registryNavItems: SidebarNavItem[] = [
		{
			title: "Registry",
			href: "/docs/registry",
			items: [],
		},
		{
			title: "Getting Started",
			href: "/docs/registry/getting-started",
			items: [],
		},
		{
			title: "FAQ",
			href: "/docs/registry/faq",
			items: [],
		},
		{
			title: "Examples",
			href: "/docs/registry/examples",
			items: [],
		},
		{
			title: "registry.json",
			href: "/docs/registry/registry-json",
			items: [],
		},
		{
			title: "registry-item.json",
			href: "/docs/registry/registry-item-json",
			items: [],
		},
	];

	return registryNavItems;
}

function generateFormsNav(): SidebarNavItem[] {
	const formsNavItems: SidebarNavItem[] = [];

	for (const doc of forms) {
		formsNavItems.push({
			title: doc.title,
			href: doc.path === "forms" ? "/docs/forms" : `/docs/forms/${doc.slug}`,
			items: [],
		});
	}

	return formsNavItems;
}

function generateMigrationNav(): SidebarNavItem[] {
	const migrationNavItems: SidebarNavItem[] = [];

	const index = migration.find((doc) => doc.title === "Migration");
	if (index) {
		migrationNavItems.push({
			title: index.title,
			href: `/docs/migration`,
			items: [],
		});
	}

	for (const doc of migration) {
		if (doc.title === "Migration") continue;
		migrationNavItems.push({
			title: doc.title,
			href: `/docs/migration/${doc.slug}`,
			items: [],
		});
	}

	return migrationNavItems;
}
const sectionsNav = generateSectionsNav();
const getStartedNav = generateGetStartedNav();
const migrationNav = generateMigrationNav();
const componentsNav = [
	{ title: "Components", href: COMPONENTS_PATH, items: [] },
	...generateComponentsNav(),
];
const installationNav = generateInstallationNav();
const darkModeNav = generateDarkModeNav();
const registryNav = generateRegistryNav();
const utilsNav = generateUtilsNav();
const aiElementsNav = generateAiElementsNav();
const formsNav = generateFormsNav();

export const sidebarNavItems: SidebarNavItem[] = [
	{
		title: "Sections",
		items: sectionsNav,
	},
	{
		title: "Components",
		items: componentsNav.slice(1),
	},
	{
		title: "AI Elements",
		items: aiElementsNav,
	},
	{
		title: "Get Started",
		items: getStartedNav,
	},
	{
		title: "Forms",
		items: formsNav,
	},
	{
		title: "Utilities",
		items: utilsNav,
	},
	{ title: "Changelog", href: "/docs/changelog", items: [] },
	{
		title: "Installation",
		items: installationNav.filter((item) => item.title !== "Installation"),
	},
	{
		title: "Dark Mode",
		items: darkModeNav,
	},
	{
		title: "Registry",
		items: registryNav,
	},
	{
		title: "Migration",
		items: migrationNav.filter((item) => item.title !== "Migration"),
	},
];

function useComponentBase(item: SidebarNavItem, pathname: string): SidebarNavItem {
	if (!item.href || !isComponentDocPage(item.href)) return item;
	const href = getComponentBaseHref(item.href, getComponentDocBase(pathname));
	return href && href !== item.href ? { ...item, href } : item;
}

export function getSidebarNavItems(pathname: string, groups = sidebarNavItems) {
	return groups.map((group) =>
		group.title === "Components"
			? { ...group, items: group.items.map((item) => useComponentBase(item, pathname)) }
			: group
	);
}

export const mainNavItems: NavItem[] = [
	{ title: "Home", href: "/" },
	{
		title: "Docs",
		href: "/docs/installation",
	},
	{
		title: "Components",
		href: "/docs/components",
	},
	{
		title: "Blocks",
		href: "/blocks",
	},
	{
		title: "Charts",
		href: "/charts/area",
	},
	{
		title: "Typeset",
		href: "/typeset",
	},
	{
		title: "Create",
		href: "/create",
	},
];

export function getFullNavItems(): Array<SidebarNavItem & { index: number }> {
	return [
		...componentsNav,
		...aiElementsNav,
		...getStartedNav,
		...utilsNav,
		...installationNav.filter((item) => item.title !== "Installation"),
		...darkModeNav.filter((item) => item.title !== "Dark Mode"),
		...registryNav,
		...formsNav,
		...migrationNav,
	].map((item, index) => ({
		...item,
		index,
	}));
}

const fullNavItems = getFullNavItems();

export function findNeighbors(pathName: string): {
	previous: SidebarNavItem | null;
	next: SidebarNavItem | null;
} {
	const path = pathName.split("?")[0].split("#")[0].replace(/\/$/, "");
	const navItems = fullNavItems.map((item) => useComponentBase(item, path));
	const index = navItems.findIndex((item) => item.href === path);
	if (index < 0) return { previous: null, next: null };

	let previous: SidebarNavItem | null = null;
	for (let i = index - 1; i >= 0; i--) {
		if (navItems[i].href !== "/llms.txt") {
			previous = navItems[i];
			break;
		}
	}

	let next: SidebarNavItem | null = null;
	for (let i = index + 1; i < navItems.length; i++) {
		if (navItems[i].href !== "/llms.txt") {
			next = navItems[i];
			break;
		}
	}

	return { previous, next };
}
