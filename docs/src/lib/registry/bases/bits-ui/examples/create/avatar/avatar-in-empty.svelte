<script lang="ts">
	import * as Avatar from "$lib/registry/bases/bits-ui/ui/avatar/index.js";
	import * as Empty from "$lib/registry/bases/bits-ui/ui/empty/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Empty">
	<Empty.Root class="w-full flex-none border">
		<Empty.Header>
			<Empty.Media>
				<Avatar.Group>
					<Avatar.Root size="lg">
						<Avatar.Image src="https://github.com/shadcn.png" alt="@shadcn" class="grayscale" />
						<Avatar.Fallback>CN</Avatar.Fallback>
					</Avatar.Root>
					<Avatar.Root size="lg">
						<Avatar.Image
							src="https://github.com/maxleiter.png"
							alt="@maxleiter"
							class="grayscale"
						/>
						<Avatar.Fallback>LR</Avatar.Fallback>
					</Avatar.Root>
					<Avatar.Root size="lg">
						<Avatar.Image
							src="https://github.com/evilrabbit.png"
							alt="@evilrabbit"
							class="grayscale"
						/>
						<Avatar.Fallback>ER</Avatar.Fallback>
					</Avatar.Root>
					<Avatar.GroupCount>
						<IconPlaceholder
							lucide="PlusIcon"
							tabler="IconPlus"
							hugeicons="PlusSignIcon"
							phosphor="PlusIcon"
							remixicon="RiAddLine"
						/>
					</Avatar.GroupCount>
				</Avatar.Group>
			</Empty.Media>
			<Empty.Title>No Team Members</Empty.Title>
			<Empty.Description>Invite your team to collaborate on this project.</Empty.Description>
		</Empty.Header>
		<Empty.Content>
			<Button>
				<IconPlaceholder
					lucide="PlusIcon"
					tabler="IconPlus"
					hugeicons="PlusSignIcon"
					phosphor="PlusIcon"
					remixicon="RiAddLine"
				/>
				Invite Members
			</Button>
		</Empty.Content>
	</Empty.Root>
</Example>
