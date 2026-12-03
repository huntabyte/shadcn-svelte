import { components } from "$content/index.js";
import { UI_SDK_DOCS_STYLE } from "$lib/registry/config.js";

export const COMPONENTS_PATH = "/docs/components";
export const UI_SDK_DOCS_PATH = `${COMPONENTS_PATH}/ui-sdk`;

export type ComponentBase = "bits-ui" | "ui-sdk";

export function getComponentDocBase(pathname: string): ComponentBase {
	return pathname === UI_SDK_DOCS_PATH || pathname.startsWith(`${UI_SDK_DOCS_PATH}/`)
		? "ui-sdk"
		: "bits-ui";
}

export function getComponentDocsPath(base: ComponentBase) {
	return base === "ui-sdk" ? UI_SDK_DOCS_PATH : COMPONENTS_PATH;
}

export function getComponentDocs(base: ComponentBase) {
	const indexPath = getComponentDocsPath(base);

	return components.filter((doc) => {
		const path = `/docs/${doc.path}`;
		return path !== indexPath && getComponentDocBase(path) === base;
	});
}

export function getComponentBaseHref(pathname: string, base: ComponentBase) {
	const currentBase = getComponentDocBase(pathname);
	const targetBasePath = getComponentDocsPath(base);
	const slug = pathname.slice(getComponentDocsPath(currentBase).length);
	const candidate = `${targetBasePath}${slug}`;

	if (!slug || getComponentDocs(base).some((doc) => `/docs/${doc.path}` === candidate)) {
		return candidate;
	}
	return undefined;
}

export function getUiSdkRegistryUrl(name: string) {
	return `https://shadcn-svelte.com/registry/bases/ui-sdk/styles/${UI_SDK_DOCS_STYLE}/${name}.json`;
}
