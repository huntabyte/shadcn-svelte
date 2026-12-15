<script lang="ts">
	import * as Empty from "$lib/registry/bases/bits-ui/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Card">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<IconPlaceholder
					lucide="FolderIcon"
					tabler="IconFolder"
					hugeicons="Folder01Icon"
					phosphor="FolderIcon"
					remixicon="RiFolderLine"
				/>
			</Empty.Media>
			<Empty.Title>No projects yet</Empty.Title>
			<Empty.Description>
				You haven&apos;t created any projects yet. Get started by creating your first project.
			</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<div class="flex gap-2">
				<Button href="#/">Create project</Button>
				<Button variant="outline">Import project</Button>
			</div>
			<Button variant="link" href="#/" class="text-muted-foreground">
				Learn more
				<IconPlaceholder
					lucide="ArrowUpRightIcon"
					tabler="IconArrowUpRight"
					hugeicons="ArrowUpRight01Icon"
					phosphor="ArrowUpRightIcon"
					remixicon="RiArrowRightUpLine"
				/>
			</Button>
		</Empty.Content>
	</Empty.Root>
</Example>
