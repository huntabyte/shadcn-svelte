<script lang="ts">
	import * as Menubar from "$lib/registry/bases/ui-sdk/ui/menubar/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			file: "File",
			newFile: "New file",
			openFile: "Open file",
			edit: "Edit",
			undo: "Undo",
			redo: "Redo",
		},
		ar: {
			file: "ملف",
			newFile: "ملف جديد",
			openFile: "فتح ملف",
			edit: "تحرير",
			undo: "تراجع",
			redo: "إعادة",
		},
		he: {
			file: "קובץ",
			newFile: "קובץ חדש",
			openFile: "פתיחת קובץ",
			edit: "עריכה",
			undo: "ביטול פעולה",
			redo: "ביצוע מחדש",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>{copy.file}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item value="new">{copy.newFile}</Menubar.Item>
				<Menubar.Item value="open">{copy.openFile}</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>{copy.edit}</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item value="undo">{copy.undo}</Menubar.Item>
				<Menubar.Item value="redo">{copy.redo}</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</div>
