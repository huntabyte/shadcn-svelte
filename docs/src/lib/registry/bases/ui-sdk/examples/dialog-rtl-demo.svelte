<script lang="ts">
	import XIcon from "@lucide/svelte/icons/x";
	import * as Dialog from "$lib/registry/bases/ui-sdk/ui/dialog/index.js";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				open: "Open dialog",
				title: "Edit profile",
				description: "Edit your profile details, then save your changes.",
				name: "Name",
				username: "Username",
				cancel: "Cancel",
				close: "Close",
				save: "Save changes",
			},
			ar: {
				open: "فتح النافذة",
				title: "تعديل الملف الشخصي",
				description: "عدّل معلومات ملفك الشخصي ثم اضغط على حفظ.",
				name: "الاسم",
				username: "اسم المستخدم",
				cancel: "إلغاء",
				close: "إغلاق",
				save: "حفظ التغييرات",
			},
			he: {
				open: "פתיחת חלון",
				title: "עריכת פרופיל",
				description: "ערכו את פרטי הפרופיל ושמרו את השינויים.",
				name: "שם",
				username: "שם משתמש",
				cancel: "ביטול",
				close: "סגירה",
				save: "שמירת השינויים",
			},
		}[locale()]
	);

	let open = $state(false);

	function saveProfile(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Dialog.Root bind:open>
		<form onsubmit={saveProfile}>
			<Dialog.Trigger type="button" class={buttonVariants({ variant: "outline" })}>
				{text.open}
			</Dialog.Trigger>
			<Dialog.Content class="sm:max-w-sm" showCloseButton={false}>
				<Dialog.Header>
					<Dialog.Title>{text.title}</Dialog.Title>
					<Dialog.Description>{text.description}</Dialog.Description>
				</Dialog.Header>
				<Field.Group>
					<Field.Field>
						<Label for="name-1-rtl">{text.name}</Label>
						<Input id="name-1-rtl" name="name" value="Pedro Duarte" />
					</Field.Field>
					<Field.Field>
						<Label for="username-1-rtl">{text.username}</Label>
						<Input id="username-1-rtl" name="username" value="@peduarte" />
					</Field.Field>
				</Field.Group>
				<Dialog.Footer>
					<Dialog.Close type="button" class={buttonVariants({ variant: "outline" })}>
						{text.cancel}
					</Dialog.Close>
					<Button type="submit">{text.save}</Button>
				</Dialog.Footer>
				<Dialog.Close
					class={buttonVariants({
						variant: "ghost",
						size: "icon-sm",
						class: "absolute end-3 top-3",
					})}
					aria-label={text.close}><XIcon /></Dialog.Close
				>
			</Dialog.Content>
		</form>
	</Dialog.Root>
</div>
