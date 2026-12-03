<script lang="ts">
	import CalculatorIcon from "@lucide/svelte/icons/calculator";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import SmileIcon from "@lucide/svelte/icons/smile";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as Command from "$lib/registry/bases/ui-sdk/ui/command/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Command.Root class="rounded-lg border shadow">
		<Command.Input aria-label="البحث عن الأوامر" placeholder="اكتب أمرًا أو ابحث…" />
		<Command.List>
			<Command.Empty>لم يتم العثور على نتائج.</Command.Empty>
			<Command.Group heading="اقتراحات">
				<Command.Item value="التقويم"><CalendarIcon /> التقويم</Command.Item>
				<Command.Item value="البحث عن الرموز التعبيرية"
					><SmileIcon /> البحث عن الرموز التعبيرية</Command.Item
				>
				<Command.Item value="الآلة الحاسبة"><CalculatorIcon /> الآلة الحاسبة</Command.Item>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading="الإعدادات">
				<Command.Item value="الملف الشخصي"
					><UserIcon /> الملف الشخصي <Command.Shortcut dir="ltr">⌘P</Command.Shortcut></Command.Item
				>
				<Command.Item value="الفوترة"
					><CreditCardIcon /> الفوترة <Command.Shortcut dir="ltr">⌘B</Command.Shortcut
					></Command.Item
				>
				<Command.Item value="الإعدادات"
					><SettingsIcon /> الإعدادات <Command.Shortcut dir="ltr">⌘S</Command.Shortcut
					></Command.Item
				>
			</Command.Group>
		</Command.List>
	</Command.Root>
</div>
