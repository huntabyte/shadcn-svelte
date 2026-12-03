<script lang="ts">
	import { mode, setMode } from "mode-watcher";
	import * as Picker from "$lib/components/picker/index.js";
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { BASE_THEMES, type BaseColorName } from "$lib/registry/config.js";
	import { IsMobile } from "$lib/registry/bases/bits-ui/hooks/is-mobile.svelte.js";
	import LockButton from "./lock-button.svelte";

	type Props = {
		submenu?: boolean;
	};

	let { submenu = false }: Props = $props();

	const designSystem = useDesignSystem();

	const isMobile = new IsMobile();

	const currentBaseColor = $derived(
		BASE_THEMES.find((base) => base.name === designSystem.baseColor) ?? BASE_THEMES[0]
	);
</script>

<div class="group/picker relative">
	<Picker.Root {submenu}>
		<Picker.Trigger {submenu}>
			<div class="flex flex-col justify-start text-left">
				<div class="text-xs text-muted-foreground">Base Color</div>
				<div class="text-sm font-medium text-foreground">
					{currentBaseColor?.title}
				</div>
			</div>
			<div
				style="--color: 
						{currentBaseColor?.cssVars?.[mode.current as 'light' | 'dark']?.['muted-foreground']}"
				class="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 rounded-full bg-(--color) select-none md:right-2.5"
			></div>
		</Picker.Trigger>
		<Picker.Content
			side={isMobile.current ? "top" : submenu ? "left" : "right"}
			align={isMobile.current ? "center" : "start"}
			sideOffset={submenu ? 5 : 20}
			{submenu}
		>
			<Picker.RadioGroup
				bind:value={designSystem.baseColor}
				onValueChange={(value) => {
					if (value === "dark") {
						setMode(mode.current === "dark" ? "light" : "dark");
						return;
					}
					designSystem.baseColor = value as BaseColorName;
				}}
			>
				<Picker.Group>
					{#each BASE_THEMES as baseColor (baseColor.name)}
						<Picker.RadioItem value={baseColor.name} closeOnSelect={false}>
							<div class="flex items-center gap-2">
								{#if mode.current}
									<div
										style="--color: {baseColor.cssVars?.[mode.current as 'light' | 'dark']?.[
											'muted-foreground'
										]};"
										class="size-4 rounded-full bg-(--color)"
									></div>
								{/if}
								{baseColor.title}
							</div>
						</Picker.RadioItem>
					{/each}
				</Picker.Group>
				<Picker.Separator />
				<Picker.Group>
					<Picker.Item
						closeOnSelect={false}
						onclick={() => {
							setMode(mode.current === "dark" ? "light" : "dark");
						}}
					>
						<div class="flex flex-col justify-start pointer-coarse:gap-1">
							<div>
								Switch to {mode.current === "dark" ? "Light" : "Dark"} Mode
							</div>
							<div class="text-xs text-muted-foreground pointer-coarse:text-sm">
								Base colors are easier to see in dark mode.
							</div>
						</div>
					</Picker.Item>
				</Picker.Group>
			</Picker.RadioGroup>
		</Picker.Content>
	</Picker.Root>
	<LockButton prop="baseColor" class="absolute top-1/2 right-8 -translate-y-1/2" />
</div>
