<script lang="ts">
	import * as Kbd from "$lib/registry/bases/ui-sdk/ui/kbd/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			modifierKeys: "Modifier keys",
			boldShortcut: "Bold shortcut",
		},
		ar: {
			modifierKeys: "مفاتيح التعديل",
			boldShortcut: "اختصار الخط العريض",
		},
		he: {
			modifierKeys: "מקשי שינוי",
			boldShortcut: "קיצור להדגשה",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<div class="flex flex-col items-center gap-4">
		<Kbd.Group dir="ltr" role="group" aria-label={copy.modifierKeys}>
			<Kbd.Root>⌘</Kbd.Root>
			<Kbd.Root>⇧</Kbd.Root>
			<Kbd.Root>⌥</Kbd.Root>
			<Kbd.Root>⌃</Kbd.Root>
		</Kbd.Group>
		<Kbd.Group dir="ltr" role="group" aria-label={copy.boldShortcut}>
			<Kbd.Root>Ctrl</Kbd.Root>
			<span>+</span>
			<Kbd.Root>B</Kbd.Root>
		</Kbd.Group>
	</div>
</div>
