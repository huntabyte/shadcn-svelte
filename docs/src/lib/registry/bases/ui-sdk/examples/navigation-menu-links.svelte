<script lang="ts">
	import * as NavigationMenu from "$lib/registry/bases/ui-sdk/ui/navigation-menu/index.js";
	import type { ComponentProps } from "svelte";
</script>

<NavigationMenu.Root>
	<NavigationMenu.List>
		<NavigationMenu.Item value="resources">
			<NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
			<NavigationMenu.Content class="grid w-52 gap-1 p-2">
				<NavigationMenu.Link href="/docs/components/ui-sdk">Components</NavigationMenu.Link>
				<NavigationMenu.Link href="/docs/components/ui-sdk/navigation-menu">
					{#snippet render({
						props,
					}: Parameters<NonNullable<ComponentProps<typeof NavigationMenu.Link>["render"]>>[0])}
						<a {...props} data-sveltekit-preload-data="hover">Navigation Menu guide</a>
					{/snippet}
				</NavigationMenu.Link>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
	</NavigationMenu.List>
</NavigationMenu.Root>
