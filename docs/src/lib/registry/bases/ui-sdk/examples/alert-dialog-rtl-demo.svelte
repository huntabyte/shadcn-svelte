<script lang="ts">
	import * as AlertDialog from "$lib/registry/bases/ui-sdk/ui/alert-dialog/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let open = $state(false);
</script>

<div dir="rtl" lang="ar" class="w-full">
	<AlertDialog.Root bind:open>
		<AlertDialog.Trigger class={buttonVariants({ variant: "outline" })}>
			عرض التأكيد
		</AlertDialog.Trigger>
		<AlertDialog.Content>
			<AlertDialog.Header>
				<AlertDialog.Title>هل أنت متأكد؟</AlertDialog.Title>
				<AlertDialog.Description>
					سيُحذف حسابك نهائيًا. لا يمكنك التراجع عن هذا الإجراء.
				</AlertDialog.Description>
			</AlertDialog.Header>
			<AlertDialog.Footer>
				<AlertDialog.Cancel>إلغاء</AlertDialog.Cancel>
				<AlertDialog.Action onclick={() => (open = false)}>متابعة</AlertDialog.Action>
			</AlertDialog.Footer>
		</AlertDialog.Content>
	</AlertDialog.Root>
</div>
