<script lang="ts">
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let statusBar = $state(true);
	let position = $state("bottom");
</script>

<div dir="rtl" lang="ar" class="w-fit">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}
			>افتح القائمة</DropdownMenu.Trigger
		>
		<DropdownMenu.Content align="start" class="w-56">
			<DropdownMenu.Group>
				<DropdownMenu.Label>الحساب</DropdownMenu.Label>
				<DropdownMenu.Item value="profile">الملف الشخصي</DropdownMenu.Item>
				<DropdownMenu.Item value="billing">الفوترة</DropdownMenu.Item>
				<DropdownMenu.Item value="settings">الإعدادات</DropdownMenu.Item>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>دعوة أعضاء الفريق</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item value="invite-email">البريد الإلكتروني</DropdownMenu.Item>
					<DropdownMenu.Item value="invite-message">رسالة</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.CheckboxItem value="status" bind:checked={statusBar}
				>شريط الحالة</DropdownMenu.CheckboxItem
			>
			<DropdownMenu.RadioGroup bind:value={position}>
				<DropdownMenu.Label>الموضع</DropdownMenu.Label>
				<DropdownMenu.RadioItem value="top">أعلى</DropdownMenu.RadioItem>
				<DropdownMenu.RadioItem value="bottom">أسفل</DropdownMenu.RadioItem>
			</DropdownMenu.RadioGroup>
			<DropdownMenu.Separator />
			<DropdownMenu.Item value="logout" variant="destructive">تسجيل الخروج</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</div>
