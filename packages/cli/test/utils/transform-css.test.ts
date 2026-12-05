import { describe, expect, it } from "vitest";
import { transformCss } from "../../src/utils/transform-css.js";

describe("registry cascade layers", () => {
	const css = { "@layer ui-sdk": {}, '@import "tw-animate-css"': {} };

	it("declares the UI SDK layer above Tailwind and repairs the order on repeat installs", () => {
		const source = '@charset "UTF-8";\n@import "tailwindcss";\n@layer ui-sdk;\n';
		const output = transformCss(source, { css });

		expect(output).toMatch(
			/^@charset "UTF-8";\s*@layer ui-sdk;\s*@import "tailwindcss";\s*@import "tw-animate-css";/
		);
		expect(transformCss(output, { css })).toBe(output);
	});

	it("preserves the layer declaration if the source has no imports", () => {
		const source = "@layer ui-sdk;\n@layer base { body { margin: 0 } }\n";
		const output = transformCss(source, { css });

		expect(output).toMatch(/^@layer ui-sdk;\s*@import "tw-animate-css";\s*@layer base/);
	});
});
