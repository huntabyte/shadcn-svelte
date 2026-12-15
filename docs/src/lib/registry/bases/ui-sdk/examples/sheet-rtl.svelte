<script lang="ts">
	import * as Sheet from "$lib/registry/bases/ui-sdk/ui/sheet/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			open: "Open sheet",
			title: "Edit profile",
			description: "Update your profile and save your changes.",
			name: "Name",
			username: "Username",
			save: "Save changes",
			close: "Close",
		},
		ar: {
			open: "افتح اللوحة",
			title: "تعديل الملف الشخصي",
			description: "عدّل معلومات ملفك الشخصي، ثم اضغط على حفظ.",
			name: "الاسم",
			username: "اسم المستخدم",
			save: "حفظ التغييرات",
			close: "إغلاق",
		},
		he: {
			open: "פתיחת לוח",
			title: "עריכת פרופיל",
			description: "עדכנו את הפרופיל ושמרו את השינויים.",
			name: "שם",
			username: "שם משתמש",
			save: "שמירת שינויים",
			close: "סגירה",
		},
	};
	const t = $derived(translations[locale()]);

	let open = $state(false);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Sheet.Root bind:open>
		<Sheet.Trigger class={buttonVariants({ variant: "outline" })}>{t.open}</Sheet.Trigger>
		<Sheet.Content side={locale() === "en" ? "right" : "left"}>
			<Sheet.Header>
				<Sheet.Title>{t.title}</Sheet.Title>
				<Sheet.Description>{t.description}</Sheet.Description>
			</Sheet.Header>
			<div class="grid flex-1 auto-rows-min gap-6 px-4">
				<div class="grid gap-3">
					<Label for="sheet-demo-name-rtl">{t.name}</Label>
					<Input id="sheet-demo-name-rtl" value="Pedro Duarte" />
				</div>
				<div class="grid gap-3">
					<Label for="sheet-demo-username-rtl">{t.username}</Label>
					<Input id="sheet-demo-username-rtl" value="@peduarte" />
				</div>
			</div>
			<Sheet.Footer>
				<Button onclick={() => (open = false)}>{t.save}</Button>
				<Sheet.Close class={buttonVariants({ variant: "outline" })}>{t.close}</Sheet.Close>
			</Sheet.Footer>
		</Sheet.Content>
	</Sheet.Root>
</div>
