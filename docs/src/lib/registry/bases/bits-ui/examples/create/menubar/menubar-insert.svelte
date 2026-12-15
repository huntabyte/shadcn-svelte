<script lang="ts">
	import * as Menubar from "$lib/registry/bases/bits-ui/ui/menubar/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Insert">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>Insert</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Sub>
					<Menubar.SubTrigger>
						<IconPlaceholder
							lucide="ImageIcon"
							tabler="IconPhoto"
							hugeicons="ImageIcon"
							phosphor="ImageIcon"
							remixicon="RiImageLine"
						/>
						Media
					</Menubar.SubTrigger>
					<Menubar.SubContent>
						<Menubar.Item>Image</Menubar.Item>
						<Menubar.Item>Video</Menubar.Item>
						<Menubar.Item>Audio</Menubar.Item>
					</Menubar.SubContent>
				</Menubar.Sub>
				<Menubar.Separator />
				<Menubar.Item>
					<IconPlaceholder
						lucide="LinkIcon"
						tabler="IconLink"
						hugeicons="LinkIcon"
						phosphor="LinkIcon"
						remixicon="RiLinksLine"
					/>
					Link <Menubar.Shortcut>⌘K</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="TableIcon"
						tabler="IconTable"
						hugeicons="TableIcon"
						phosphor="TableIcon"
						remixicon="RiTableLine"
					/>
					Table
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>Tools</Menubar.Trigger>
			<Menubar.Content class="w-44">
				<Menubar.Item>
					<IconPlaceholder
						lucide="SearchIcon"
						tabler="IconSearch"
						hugeicons="SearchIcon"
						phosphor="MagnifyingGlassIcon"
						remixicon="RiSearchLine"
					/>
					Find & Replace <Menubar.Shortcut>⌘F</Menubar.Shortcut>
				</Menubar.Item>
				<Menubar.Item>
					<IconPlaceholder
						lucide="CheckIcon"
						tabler="IconCheck"
						hugeicons="Tick02Icon"
						phosphor="CheckIcon"
						remixicon="RiCheckLine"
					/>
					Spell Check
				</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</Example>
