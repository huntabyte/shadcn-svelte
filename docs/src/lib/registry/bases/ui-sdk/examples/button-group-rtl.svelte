<script lang="ts">
	import Archive from "@lucide/svelte/icons/archive";
	import ArrowLeft from "@lucide/svelte/icons/arrow-left";
	import CalendarPlus from "@lucide/svelte/icons/calendar-plus";
	import Clock from "@lucide/svelte/icons/clock";
	import ListFilter from "@lucide/svelte/icons/list-filter";
	import MailCheck from "@lucide/svelte/icons/mail-check";
	import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
	import Tag from "@lucide/svelte/icons/tag";
	import Trash2 from "@lucide/svelte/icons/trash-2";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	let label = $state("personal");

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			back: "رجوع",
			archive: "أرشفة",
			report: "إبلاغ",
			snooze: "تأجيل",
			more: "خيارات إضافية",
			markRead: "وضع علامة مقروء",
			calendar: "إضافة إلى التقويم",
			list: "إضافة إلى القائمة",
			labelAs: "تصنيف باسم…",
			personal: "شخصي",
			work: "العمل",
			other: "أخرى",
			trash: "حذف",
		},
		en: {
			back: "Go back",
			archive: "Archive",
			report: "Report",
			snooze: "Snooze",
			more: "More options",
			markRead: "Mark as read",
			calendar: "Add to calendar",
			list: "Add to list",
			labelAs: "Label as…",
			personal: "Personal",
			work: "Work",
			other: "Other",
			trash: "Trash",
		},
		he: {
			back: "חזרה",
			archive: "ארכיון",
			report: "דיווח",
			snooze: "השהיה",
			more: "אפשרויות נוספות",
			markRead: "סימון כנקרא",
			calendar: "הוספה ליומן",
			list: "הוספה לרשימה",
			labelAs: "תיוג בתור…",
			personal: "אישי",
			work: "עבודה",
			other: "אחר",
			trash: "אשפה",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<ButtonGroup.Root>
		<ButtonGroup.Root class="hidden sm:flex">
			<Button variant="outline" size="icon" aria-label={text.back}>
				<ArrowLeft class="rtl:scale-x-[-1]" />
			</Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="outline">{text.archive}</Button>
			<Button variant="outline">{text.report}</Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="outline">{text.snooze}</Button>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet render({ props })}
						<Button {...props} variant="outline" size="icon" aria-label={text.more}>
							<MoreHorizontal />
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" class="w-40">
					<DropdownMenu.Group>
						<DropdownMenu.Item value="markRead">
							<MailCheck />
							{text.markRead}
						</DropdownMenu.Item>
						<DropdownMenu.Item value="archive">
							<Archive />
							{text.archive}
						</DropdownMenu.Item>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item value="snooze">
							<Clock />
							{text.snooze}
						</DropdownMenu.Item>
						<DropdownMenu.Item value="calendar">
							<CalendarPlus />
							{text.calendar}
						</DropdownMenu.Item>
						<DropdownMenu.Item value="list">
							<ListFilter />
							{text.list}
						</DropdownMenu.Item>
						<DropdownMenu.Sub>
							<DropdownMenu.SubTrigger>
								<Tag />
								{text.labelAs}
							</DropdownMenu.SubTrigger>
							<DropdownMenu.SubContent>
								<DropdownMenu.RadioGroup bind:value={label}>
									<DropdownMenu.RadioItem value="personal">{text.personal}</DropdownMenu.RadioItem>
									<DropdownMenu.RadioItem value="work">{text.work}</DropdownMenu.RadioItem>
									<DropdownMenu.RadioItem value="other">{text.other}</DropdownMenu.RadioItem>
								</DropdownMenu.RadioGroup>
							</DropdownMenu.SubContent>
						</DropdownMenu.Sub>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item value="trash" variant="destructive">
							<Trash2 />
							{text.trash}
						</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</ButtonGroup.Root>
	</ButtonGroup.Root>
</div>
