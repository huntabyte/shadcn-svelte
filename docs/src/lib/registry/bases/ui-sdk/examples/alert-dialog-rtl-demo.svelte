<script lang="ts">
	import * as AlertDialog from "$lib/registry/bases/ui-sdk/ui/alert-dialog/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let open = $state(false);
</script>

<div dir="rtl" class="w-full">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}>
			Show Dialog
		</AlertDialog.Trigger>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>Are you absolutely sure?</AlertDialog.Title>
				<AlertDialog.Description>
					This action cannot be undone. This will permanently delete your account from our servers.
				</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
				<AlertDialog.Action onclick={() => (open = false)}>Continue</AlertDialog.Action>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</div>
