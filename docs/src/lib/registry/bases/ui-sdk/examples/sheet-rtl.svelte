<script lang="ts">
	import * as Sheet from "$lib/registry/bases/ui-sdk/ui/sheet/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";

	let open = $state(false);
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Sheet.Root bind:open>
		<Sheet.Trigger class={buttonVariants({ variant: "outline" })}>افتح اللوحة</Sheet.Trigger>
		<Sheet.Content side="left">
			<Sheet.Header>
				<Sheet.Title>تعديل الملف الشخصي</Sheet.Title>
				<Sheet.Description>عدّل معلومات ملفك الشخصي، ثم اضغط على حفظ.</Sheet.Description>
			</Sheet.Header>
			<div class="grid flex-1 auto-rows-min gap-6 px-4">
				<div class="grid gap-3">
					<Label for="sheet-demo-name-rtl">الاسم</Label>
					<Input id="sheet-demo-name-rtl" value="Pedro Duarte" />
				</div>
				<div class="grid gap-3">
					<Label for="sheet-demo-username-rtl">اسم المستخدم</Label>
					<Input id="sheet-demo-username-rtl" value="@peduarte" />
				</div>
			</div>
			<Sheet.Footer>
				<Button onclick={() => (open = false)}>حفظ التغييرات</Button>
				<Sheet.Close class={buttonVariants({ variant: "outline" })}>إغلاق</Sheet.Close>
			</Sheet.Footer>
		</Sheet.Content>
	</Sheet.Root>
</div>
