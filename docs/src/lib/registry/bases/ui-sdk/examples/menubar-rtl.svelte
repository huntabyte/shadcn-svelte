<script lang="ts">
	import * as Menubar from "$lib/registry/bases/ui-sdk/ui/menubar/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>ملف</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item value="new">ملف جديد</Menubar.Item>
				<Menubar.Item value="open">فتح ملف</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>تحرير</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item value="undo">تراجع</Menubar.Item>
				<Menubar.Item value="redo">إعادة</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</div>
