import { getComponentDocBase, isUiSdkRegistryDoc } from "$lib/component-docs.js";
import { getDoc, getDocEntries } from "$lib/docs.js";
import type { HighlightedBlock } from "../../../../api/block/[block]/+server.js";
import type { EntryGenerator, PageLoad } from "./$types.js";

export const prerender = true;

export const entries: EntryGenerator = () => {
	console.info("Prerendering /docs");
	return getDocEntries();
};

/**
 * Any components / blocks that won't have a .json file associated with them.
 */
const ITEMS_TO_IGNORE = ["combobox", "data-table", "date-picker", "typography"];

export const load: PageLoad = async ({ params, fetch }) => {
	const doc = await getDoc(params.slug);
	const base = getComponentDocBase(`/docs/${params.slug}`);
	const name = doc.metadata.slug.split("/").at(-1) ?? "";
	if (isUiSdkRegistryDoc(`/docs/${params.slug}`)) {
		const res = await fetch(`/api/block/ui-sdk-${name}`);
		const item: HighlightedBlock = await res.json();
		return { ...doc, viewerData: item };
	}

	if (
		params.slug.startsWith("components/") &&
		base === "bits-ui" &&
		!ITEMS_TO_IGNORE.includes(name)
	) {
		const res = await fetch(`/api/block/${name}`);
		const item: HighlightedBlock = await res.json();

		return { ...doc, viewerData: item };
	}

	return { ...doc, viewerData: null };
};
