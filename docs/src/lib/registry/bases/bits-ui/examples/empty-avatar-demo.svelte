<script lang="ts">
	import * as Avatar from "$lib/registry/bases/bits-ui/ui/avatar/index.js";
	import * as Empty from "$lib/registry/bases/bits-ui/ui/empty/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
</script>

<Empty.Root>
	<Empty.Header>
		<Empty.Media variant="default">
			<Avatar.Root class="size-12">
				<Avatar.Image src="https://github.com/shadcn.png" class="grayscale" />
				<Avatar.Fallback>LR</Avatar.Fallback>
			</Avatar.Root>
		</Empty.Media>
		<Empty.Title>User Offline</Empty.Title>
		<Empty.Description>
			This user is currently offline. You can leave a message to notify them or try again later.
		</Empty.Description>
	</Empty.Header>
	<Empty.Content>
		<Button size="sm">Leave Message</Button>
	</Empty.Content>
</Empty.Root>
