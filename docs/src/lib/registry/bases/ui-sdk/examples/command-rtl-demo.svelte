<script lang="ts">
	import CalculatorIcon from "@lucide/svelte/icons/calculator";
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import SmileIcon from "@lucide/svelte/icons/smile";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as Command from "$lib/registry/bases/ui-sdk/ui/command/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				search: "Search commands",
				placeholder: "Type a command or search…",
				empty: "No results found.",
				suggestions: "Suggestions",
				calendar: "Calendar",
				emoji: "Search emoji",
				calculator: "Calculator",
				settings: "Settings",
				profile: "Profile",
				billing: "Billing",
			},
			ar: {
				search: "البحث عن الأوامر",
				placeholder: "اكتب أمرًا أو ابحث…",
				empty: "لم يتم العثور على نتائج.",
				suggestions: "اقتراحات",
				calendar: "التقويم",
				emoji: "البحث عن الرموز التعبيرية",
				calculator: "الآلة الحاسبة",
				settings: "الإعدادات",
				profile: "الملف الشخصي",
				billing: "الفوترة",
			},
			he: {
				search: "חיפוש פקודות",
				placeholder: "הקלידו פקודה או חפשו…",
				empty: "לא נמצאו תוצאות.",
				suggestions: "הצעות",
				calendar: "לוח שנה",
				emoji: "חיפוש אימוג׳י",
				calculator: "מחשבון",
				settings: "הגדרות",
				profile: "פרופיל",
				billing: "חיוב",
			},
		}[locale()]
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Command.Root class="rounded-lg border shadow">
		<Command.Input aria-label={text.search} placeholder={text.placeholder} />
		<Command.Empty>{text.empty}</Command.Empty>
		<Command.List>
			<Command.Group heading={text.suggestions}>
				<Command.Item value="calendar" label={text.calendar}
					><CalendarIcon /> {text.calendar}</Command.Item
				>
				<Command.Item value="emoji" label={text.emoji}><SmileIcon /> {text.emoji}</Command.Item>
				<Command.Item value="calculator" label={text.calculator} disabled
					><CalculatorIcon /> {text.calculator}</Command.Item
				>
			</Command.Group>
			<Command.Separator />
			<Command.Group heading={text.settings}>
				<Command.Item value="profile" label={text.profile}
					><UserIcon />
					{text.profile}
					<Command.Shortcut dir="ltr">⌘P</Command.Shortcut></Command.Item
				>
				<Command.Item value="billing" label={text.billing}
					><CreditCardIcon />
					{text.billing}
					<Command.Shortcut dir="ltr">⌘B</Command.Shortcut></Command.Item
				>
				<Command.Item value="settings" label={text.settings}
					><SettingsIcon />
					{text.settings}
					<Command.Shortcut dir="ltr">⌘S</Command.Shortcut></Command.Item
				>
			</Command.Group>
		</Command.List>
	</Command.Root>
</div>
