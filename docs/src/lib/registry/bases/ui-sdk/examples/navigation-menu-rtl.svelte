<script lang="ts">
	import * as NavigationMenu from "$lib/registry/bases/ui-sdk/ui/navigation-menu/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<NavigationMenu.Root>
		<NavigationMenu.List>
			<NavigationMenu.Item value="docs">
				<NavigationMenu.Trigger>Docs</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-48 gap-1 p-2">
					<NavigationMenu.Link href="/docs">Introduction</NavigationMenu.Link>
					<NavigationMenu.Link href="/docs/installation">Installation</NavigationMenu.Link>
				</NavigationMenu.Content>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</div>
