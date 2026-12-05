<script lang="ts">
	import Plus from "@lucide/svelte/icons/plus";
	import * as Avatar from "$lib/registry/bases/ui-sdk/ui/avatar/index.js";
	import * as Item from "$lib/registry/bases/ui-sdk/ui/item/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	const people = [
		{
			username: "shadcn",
			avatar: "https://github.com/shadcn.png",
			email: "shadcn@vercel.com",
		},
		{
			username: "maxleiter",
			avatar: "https://github.com/maxleiter.png",
			email: "maxleiter@vercel.com",
		},
		{
			username: "evilrabbit",
			avatar: "https://github.com/evilrabbit.png",
			email: "evilrabbit@vercel.com",
		},
	];
</script>

<Item.Group class="max-w-sm">
	{#each people as person (person.username)}
		<Item.Root role="listitem" variant="outline">
			<Item.Media>
				<Avatar.Root aria-hidden="true">
					<Avatar.Image alt="" src={person.avatar} class="grayscale" />
					<Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
				</Avatar.Root>
			</Item.Media>
			<Item.Content class="gap-1">
				<Item.Title>{person.username}</Item.Title>
				<Item.Description>{person.email}</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button
					aria-label={`Add ${person.username}`}
					variant="ghost"
					size="icon"
					class="rounded-full"
				>
					<Plus />
				</Button>
			</Item.Actions>
		</Item.Root>
	{/each}
</Item.Group>
