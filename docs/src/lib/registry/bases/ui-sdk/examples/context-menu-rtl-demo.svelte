<script lang="ts">
	import * as ContextMenu from "$lib/registry/bases/ui-sdk/ui/context-menu/index.js";

	let showBookmarks = $state(true);
	let person = $state("layla");
</script>

<div dir="rtl" lang="ar" class="w-full max-w-xs">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex aspect-video items-center justify-center rounded-xl border border-dashed text-sm"
		>
			<span class="hidden pointer-fine:inline">انقر بزر الفأرة الأيمن هنا</span>
			<span class="hidden pointer-coarse:inline">اضغط مطولًا هنا</span>
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Group>
				<ContextMenu.Label>التنقّل</ContextMenu.Label>
				<ContextMenu.Item value="back"
					>رجوع <ContextMenu.Shortcut dir="ltr">⌘[</ContextMenu.Shortcut></ContextMenu.Item
				>
				<ContextMenu.Item value="forward" disabled
					>تقدّم <ContextMenu.Shortcut dir="ltr">⌘]</ContextMenu.Shortcut></ContextMenu.Item
				>
				<ContextMenu.Item value="reload"
					>إعادة تحميل <ContextMenu.Shortcut dir="ltr">⌘R</ContextMenu.Shortcut></ContextMenu.Item
				>
			</ContextMenu.Group>
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger>المزيد من الأدوات</ContextMenu.SubTrigger>
				<ContextMenu.SubContent>
					<ContextMenu.Item value="save">حفظ الصفحة…</ContextMenu.Item>
					<ContextMenu.Item value="shortcut">إنشاء اختصار…</ContextMenu.Item>
					<ContextMenu.Item value="delete" variant="destructive">حذف</ContextMenu.Item>
				</ContextMenu.SubContent>
			</ContextMenu.Sub>
			<ContextMenu.Separator />
			<ContextMenu.CheckboxItem value="bookmarks" bind:checked={showBookmarks}
				>إظهار الإشارات المرجعية</ContextMenu.CheckboxItem
			>
			<ContextMenu.RadioGroup bind:value={person}>
				<ContextMenu.Label>الملفات الشخصية</ContextMenu.Label>
				<ContextMenu.RadioItem value="layla">ليلى</ContextMenu.RadioItem>
				<ContextMenu.RadioItem value="samir">سمير</ContextMenu.RadioItem>
			</ContextMenu.RadioGroup>
		</ContextMenu.Content>
	</ContextMenu.Root>
</div>
