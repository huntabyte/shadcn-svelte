/**
 * Resolve an authored content path to its public documentation slug.
 * Bits UI component pages use the original unqualified URLs.
 * @param {string} path Path relative to the content directory.
 */
export function getDocSlug(path) {
	return path
		.replace(/^components\/bits-ui\//, "components/")
		.replace(/\.md$/, "")
		.replace(/\/index$/, "");
}
