<script lang="ts">
	import * as Dialog from "$lib/registry/bases/ui-sdk/ui/dialog/index.js";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";

	let open = $state(false);

	function saveProfile(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<div dir="rtl" class="w-full">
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
				<Field.Group>
					<Field.Field>
						<Label for="name-1">Name</Label>
						<Input id="name-1" name="name" value="Pedro Duarte" />
					</Field.Field>
					<Field.Field>
						<Label for="username-1">Username</Label>
						<Input id="username-1" name="username" value="@peduarte" />
					</Field.Field>
				</Field.Group>
				<Dialog.Footer>
					<Dialog.Close type="button" class={buttonVariants({ variant: "outline" })}>
						Cancel
					</Dialog.Close>
					<Button type="submit">Save changes</Button>
				</Dialog.Footer>
			</Dialog.Content>
		</form>
	</Dialog.Root>
</div>
