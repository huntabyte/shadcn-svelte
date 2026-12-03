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

<div dir="rtl" lang="ar" class="w-full">
	<Dialog.Root bind:open>
		<form onsubmit={saveProfile}>
			<Dialog.Trigger type="button" class={buttonVariants({ variant: "outline" })}>
				فتح النافذة
			</Dialog.Trigger>
			<Dialog.Content class="sm:max-w-sm">
				<Dialog.Header>
					<Dialog.Title>تعديل الملف الشخصي</Dialog.Title>
					<Dialog.Description>عدّل معلومات ملفك الشخصي ثم اضغط على حفظ.</Dialog.Description>
				</Dialog.Header>
				<Field.Group>
					<Field.Field>
						<Label for="name-1-rtl">الاسم</Label>
						<Input id="name-1-rtl" name="name" value="Pedro Duarte" />
					</Field.Field>
					<Field.Field>
						<Label for="username-1-rtl">اسم المستخدم</Label>
						<Input id="username-1-rtl" name="username" value="@peduarte" />
					</Field.Field>
				</Field.Group>
				<Dialog.Footer>
					<Dialog.Close type="button" class={buttonVariants({ variant: "outline" })}>
						إلغاء
					</Dialog.Close>
					<Button type="submit">حفظ التغييرات</Button>
				</Dialog.Footer>
			</Dialog.Content>
		</form>
	</Dialog.Root>
</div>
