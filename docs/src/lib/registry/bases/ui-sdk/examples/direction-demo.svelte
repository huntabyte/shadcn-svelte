<script lang="ts">
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Tabs.Root defaultValue="overview">
		<Tabs.List aria-label="تفاصيل الحساب">
			<Tabs.Trigger value="overview">نظرة عامة</Tabs.Trigger>
			<Tabs.Trigger value="settings">الإعدادات</Tabs.Trigger>
		</Tabs.List>
		<Tabs.Content value="overview">معلومات الحساب</Tabs.Content>
		<Tabs.Content value="settings">إعدادات الحساب</Tabs.Content>
	</Tabs.Root>
</div>
