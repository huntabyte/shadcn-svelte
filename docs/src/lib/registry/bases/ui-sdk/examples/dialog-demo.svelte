<script lang="ts">
	import * as Dialog from "$lib/registry/bases/ui-sdk/ui/dialog/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let open = $state(false);

	function saveProfile(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<Dialog.Root bind:open>
	<form onsubmit={saveProfile}>
		<Dialog.Trigger type="button" class={buttonVariants({ variant: "outline" })}>
			Open Dialog
		</Dialog.Trigger>
		<Dialog.Content class="sm:max-w-sm">
			<Dialog.Header>
				<Dialog.Title>Edit profile</Dialog.Title>
				<Dialog.Description>
					Make changes to your profile here. Click save when you&apos;re done.
				</Dialog.Description>
			</Dialog.Header>
			<div class="flex flex-col gap-4">
				<label class="flex flex-col gap-2 text-sm font-medium">
					Name
					<input
						name="name"
						value="Pedro Duarte"
						class="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm font-normal outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
					/>
				</label>
				<label class="flex flex-col gap-2 text-sm font-medium">
					Username
					<input
						name="username"
						value="@peduarte"
						class="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm font-normal outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
					/>
				</label>
			</div>
			<Dialog.Footer>
				<Dialog.Close type="button" class={buttonVariants({ variant: "outline" })}>
					Cancel
				</Dialog.Close>
				<Button type="submit">Save changes</Button>
			</Dialog.Footer>
		</Dialog.Content>
	</form>
</Dialog.Root>
