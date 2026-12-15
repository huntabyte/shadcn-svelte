<script lang="ts">
	import * as Sheet from "$lib/registry/bases/bits-ui/ui/sheet/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/bits-ui/ui/button/index.js";

	const SHEET_SIDES = ["top", "right", "bottom", "left"] as const;
</script>

<div class="flex flex-wrap gap-2">
	{#each SHEET_SIDES as side (side)}
		<Sheet.Root>
			<Sheet.Trigger class={buttonVariants({ variant: "outline", class: "capitalize" })}>
				{side}
			</Sheet.Trigger>
			<Sheet.Content {side} class="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]">
				<Sheet.Header>
					<Sheet.Title>Edit profile</Sheet.Title>
					<Sheet.Description>
						Make changes to your profile here. Click save when you're done.
					</Sheet.Description>
				</Sheet.Header>
				<div class="no-scrollbar overflow-y-auto px-4">
					{#each { length: 10 } as _, index (index)}
						<p class="mb-2 leading-relaxed">
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
							incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
							exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
							dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
							Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
							mollit anim id est laborum.
						</p>
					{/each}
				</div>
				<Sheet.Footer>
					<Button type="submit">Save changes</Button>
					<Sheet.Close class={buttonVariants({ variant: "outline" })}>Cancel</Sheet.Close>
				</Sheet.Footer>
			</Sheet.Content>
		</Sheet.Root>
	{/each}
</div>
