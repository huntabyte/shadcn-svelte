<script lang="ts">
	import * as NativeSelect from "$lib/registry/bases/ui-sdk/ui/native-select/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			status: "Status",
			chooseStatus: "Select a status",
			todo: "To do",
			inProgress: "In progress",
			done: "Done",
			cancelled: "Cancelled",
		},
		ar: {
			status: "الحالة",
			chooseStatus: "اختر الحالة",
			todo: "لم يبدأ",
			inProgress: "قيد التنفيذ",
			done: "مكتمل",
			cancelled: "ملغى",
		},
		he: {
			status: "סטטוס",
			chooseStatus: "בחירת סטטוס",
			todo: "לביצוע",
			inProgress: "בתהליך",
			done: "הושלם",
			cancelled: "בוטל",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<NativeSelect.Root aria-label={copy.status}>
		<NativeSelect.Option value="">{copy.chooseStatus}</NativeSelect.Option>
		<NativeSelect.Option value="todo">{copy.todo}</NativeSelect.Option>
		<NativeSelect.Option value="in-progress">{copy.inProgress}</NativeSelect.Option>
		<NativeSelect.Option value="done">{copy.done}</NativeSelect.Option>
		<NativeSelect.Option value="cancelled">{copy.cancelled}</NativeSelect.Option>
	</NativeSelect.Root>
</div>
