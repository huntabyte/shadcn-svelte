<script lang="ts">
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";
</script>

<div dir="rtl" lang="ar" class="grid w-full max-w-sm gap-6">
	<Tabs.Root defaultValue="overview">
		<Tabs.List aria-label="تفاصيل الحساب">
			<Tabs.Trigger value="overview">نظرة عامة</Tabs.Trigger>
			<Tabs.Trigger value="settings">الإعدادات</Tabs.Trigger>
		</Tabs.List>
		<Tabs.Content value="overview">معلومات الحساب</Tabs.Content>
		<Tabs.Content value="settings">إعدادات الحساب</Tabs.Content>
	</Tabs.Root>
	<div dir="ltr" lang="en">
		<Tabs.Root defaultValue="overview">
			<Tabs.List aria-label="Account details">
				<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
				<Tabs.Trigger value="settings">Settings</Tabs.Trigger>
			</Tabs.List>
			<Tabs.Content value="overview">Account information</Tabs.Content>
			<Tabs.Content value="settings">Account settings</Tabs.Content>
		</Tabs.Root>
	</div>
</div>
