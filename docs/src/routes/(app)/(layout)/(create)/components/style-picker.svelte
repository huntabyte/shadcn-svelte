<script lang="ts">
	import * as Picker from "$lib/components/picker/index.js";
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { IsMobile } from "$lib/registry/bases/bits-ui/hooks/is-mobile.svelte.js";
	import { STYLES } from "$lib/registry/config.js";
	import LockButton from "./lock-button.svelte";

	type Props = {
		submenu?: boolean;
	};

	let { submenu = false }: Props = $props();

	const designSystem = useDesignSystem();

	const currentStyle = $derived(
		STYLES.find((style) => style.name === designSystem.style) ?? STYLES[0]
	);

	const isMobile = new IsMobile();
</script>

<div class="group/picker relative">
	<Picker.Root {submenu}>
		<Picker.Trigger {submenu}>
			<div class="flex flex-col justify-start text-left">
				<div class="text-xs text-muted-foreground">Style</div>
				<div class="text-sm font-medium text-foreground">
					{currentStyle?.title}
				</div>
			</div>
			<div
				class="pointer-events-none absolute top-1/2 right-4 flex size-4 -translate-y-1/2 items-center justify-center select-none md:right-2.5"
			>
				<currentStyle.icon class="size-4" />
			</div>
		</Picker.Trigger>
		<Picker.Content
			side={isMobile.current ? "top" : submenu ? "left" : "right"}
			align={isMobile.current ? "center" : "start"}
			class="md:w-64"
			sideOffset={submenu ? 5 : 20}
			{submenu}
		>
			<Picker.RadioGroup bind:value={designSystem.style}>
				<Picker.Group>
					{#each STYLES as style, i (style.name)}
						<Picker.RadioItem value={style.name} closeOnSelect={false}>
							<div class="flex items-start gap-2">
								<div class="flex size-4 translate-y-0.5 items-center justify-center">
									<style.icon class="size-4" />
								</div>
								<div class="flex flex-col justify-start pointer-coarse:gap-1">
									<div>{style.title}</div>
									<div class="text-xs text-muted-foreground! pointer-coarse:text-sm">
										{style.description}
									</div>
								</div>
							</div>
						</Picker.RadioItem>
						{#if i < STYLES.length - 1}
							<Picker.Separator />
						{/if}
					{/each}
				</Picker.Group>
			</Picker.RadioGroup>
		</Picker.Content>
	</Picker.Root>
	<LockButton prop="style" class="absolute top-1/2 right-8 -translate-y-1/2" />
</div>
