<script lang="ts">
	import SquareTerminal from "@lucide/svelte/icons/square-terminal";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import Cta from "$lib/components/cta.svelte";
	import Ethical from "$lib/components/ethical.svelte";
	import Separator from "$lib/registry/bases/bits-ui/ui/separator/separator.svelte";
	import { FONT_HEADING_OPTIONS, FONTS } from "$lib/fonts.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import BaseColorPicker from "./base-color-picker.svelte";
	import ChartColorPicker from "./chart-color-picker.svelte";
	import CopyPreset from "./copy-preset.svelte";
	import FontPicker from "./font-picker.svelte";
	import IconLibraryPicker from "./icon-library-picker.svelte";
	import MainMenu from "./main-menu.svelte";
	import MenuAccentPicker from "./menu-accent-picker.svelte";
	import MenuColorPicker from "./menu-color-picker.svelte";
	import OpenPreset from "./open-preset.svelte";
	import RadiusPicker from "./radius-picker.svelte";
	import RandomButton from "./random-button.svelte";
	import StylePicker from "./style-picker.svelte";
	import ThemePicker from "./theme-picker.svelte";
	import { InitializeProjectCtx } from "./initialize-project-context.svelte.js";

	const initializeProjectCtx = InitializeProjectCtx.get();
</script>

<Tooltip.Provider>
	<div
		class="isolate z-10 flex max-h-full min-h-0 w-full flex-col gap-2 self-start md:w-(--customizer-width)"
	>
		<Card.Root
			class="dark min-h-0 w-full flex-1 gap-0 rounded-2xl bg-card/90 shadow-xl backdrop-blur-xl"
			size="sm"
		>
			<Card.Header
				class="hidden items-center justify-between gap-2 border-b px-3! group-data-reversed/layout:flex-row-reverse md:flex"
			>
				<MainMenu />
			</Card.Header>
			<Card.Content
				class="no-scrollbar min-h-0 flex-1 overflow-x-auto overflow-y-hidden p-0 max-md:flex max-md:gap-2.5 max-md:px-3 max-md:pb-3 md:overflow-y-auto"
			>
				<div
					class="flex shrink-0 flex-row gap-2.5 p-3 max-md:p-0 max-md:py-px md:flex-col md:gap-3.25"
				>
					<StylePicker />
				</div>
				<Separator class="hidden md:block" />
				<div
					class="flex shrink-0 flex-row gap-2.5 p-3 max-md:p-0 max-md:py-px md:flex-col md:gap-3.25"
				>
					<BaseColorPicker />
					<ThemePicker />
					<ChartColorPicker />
				</div>
				<Separator class="hidden md:block" />
				<div
					class="flex shrink-0 flex-row gap-2.5 p-3 max-md:p-0 max-md:py-px md:flex-col md:gap-3.25"
				>
					<FontPicker label="Heading" param="fontHeading" fonts={FONT_HEADING_OPTIONS} />
					<FontPicker label="Font" param="font" fonts={FONTS} />
				</div>
				<Separator class="hidden md:block" />
				<div
					class="flex shrink-0 flex-row gap-2.5 p-3 max-md:p-0 max-md:py-px md:flex-col md:gap-3.25"
				>
					<IconLibraryPicker />
					<RadiusPicker />
				</div>
				<Separator class="hidden md:block" />
				<div
					class="flex shrink-0 flex-row gap-2.5 p-3 max-md:p-0 max-md:py-px md:flex-col md:gap-3.25"
				>
					<MenuColorPicker />
					<MenuAccentPicker />
				</div>
			</Card.Content>
			<Card.Footer class="flex min-w-0 gap-2 px-3! md:flex-col md:**:[button,a]:w-full">
				<CopyPreset class="min-w-0 flex-1 md:flex-none" />
				<OpenPreset class="flex-none max-md:px-4!" />
				<RandomButton class="flex-none max-md:px-4!" />
			</Card.Footer>
			<Card.Footer
				class="hidden min-w-0 gap-2 px-3! pt-2 md:flex md:flex-col md:**:[button,a]:w-full"
			>
				<Button variant="default" onclick={() => (initializeProjectCtx.open = true)}>
					<SquareTerminal />
					Initialize Project
				</Button>
			</Card.Footer>
		</Card.Root>
		<div class="hidden w-full shrink-0 md:block">
			<Cta />
		</div>
		<div class="hidden flex-col gap-12 md:flex">
			<Ethical />
		</div>
	</div>
</Tooltip.Provider>
