<script lang="ts">
	import ChevronDown from "@lucide/svelte/icons/chevron-down";
	import * as Avatar from "$lib/registry/bases/bits-ui/ui/avatar/index.js";
	import * as DropdownMenu from "$lib/registry/bases/bits-ui/ui/dropdown-menu/index.js";
	import * as Item from "$lib/registry/bases/bits-ui/ui/item/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";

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

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			<Button {...props} variant="outline">
				Select <ChevronDown />
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-auto" align="end">
		<DropdownMenu.Group>
			{#each people as person (person.username)}
				<DropdownMenu.Item>
					<Item.Root size="xs" class="w-full p-2">
						<Item.Media>
							<Avatar.Root class="size-[--spacing(6.5)]">
								<Avatar.Image src={person.avatar} class="grayscale" />
								<Avatar.Fallback>{person.username.charAt(0)}</Avatar.Fallback>
							</Avatar.Root>
						</Item.Media>
						<Item.Content class="gap-0">
							<Item.Title>{person.username}</Item.Title>
							<Item.Description class="leading-none">{person.email}</Item.Description>
						</Item.Content>
					</Item.Root>
				</DropdownMenu.Item>
			{/each}
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
