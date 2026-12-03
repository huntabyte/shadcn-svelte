<script lang="ts">
	import * as Sheet from "$lib/registry/bases/ui-sdk/ui/sheet/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";

	let open = $state(false);
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Sheet.Root bind:open>
		<Sheet.Trigger class={buttonVariants({ variant: "outline" })}>Open</Sheet.Trigger>
		<Sheet.Content side="right">
			<Sheet.Header>
				<Sheet.Title>Edit profile</Sheet.Title>
				<Sheet.Description>
					Make changes to your profile here. Click save when you're done.
				</Sheet.Description>
			</Sheet.Header>
			<div class="grid flex-1 auto-rows-min gap-6 px-4">
				<div class="grid gap-3">
					<Label for="sheet-demo-name">Name</Label>
					<Input id="sheet-demo-name" value="Pedro Duarte" />
				</div>
				<div class="grid gap-3">
					<Label for="sheet-demo-username">Username</Label>
					<Input id="sheet-demo-username" value="@peduarte" />
				</div>
			</div>
			<Sheet.Footer>
				<Button onclick={() => (open = false)}>Save changes</Button>
				<Sheet.Close class={buttonVariants({ variant: "outline" })}>Close</Sheet.Close>
			</Sheet.Footer>
		</Sheet.Content>
	</Sheet.Root>
</div>
