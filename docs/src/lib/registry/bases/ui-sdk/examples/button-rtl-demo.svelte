<script lang="ts">
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Spinner } from "$lib/registry/bases/ui-sdk/ui/spinner/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			button: "زر",
			next: "متابعة",
			delete: "حذف",
			loading: "جارٍ التحميل",
		},
		en: {
			button: "Button",
			next: "Continue",
			delete: "Delete",
			loading: "Loading",
		},
		he: {
			button: "כפתור",
			next: "המשך",
			delete: "מחיקה",
			loading: "בטעינה",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div
	dir={locale() === "en" ? "ltr" : "rtl"}
	lang={locale()}
	class="flex flex-wrap items-center gap-2"
>
	<Button variant="outline">{text.button}</Button>
	<Button>{text.next} <ArrowLeftIcon class="ltr:scale-x-[-1]" /></Button>
	<Button variant="destructive"><Trash2Icon /> {text.delete}</Button>
	<Button variant="outline" disabled><Spinner /> {text.loading}</Button>
</div>
