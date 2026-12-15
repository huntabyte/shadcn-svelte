<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				choose: "Pick a date",
			},
			ar: {
				choose: "اختر تاريخًا",
			},
			he: {
				choose: "בחירת תאריך",
			},
		}[locale()]
	);

	let open = $state(false);
	let value = $state<string | null>(null);
	const calendarLocale = $derived(`${locale()}-u-ca-gregory`);
	const formatter = $derived(
		new Intl.DateTimeFormat(calendarLocale, {
			dateStyle: "medium",
			timeZone: "UTC",
		})
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet render({ props })}
				<Button {...props} variant="outline" class="w-56 justify-start">
					<CalendarIcon />
					{value ? formatter.format(new Date(value)) : text.choose}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content aria-label={text.choose} align="start" class="w-auto p-0">
			<Calendar
				locale={calendarLocale}
				aria-label={text.choose}
				{value}
				onValueChange={(next) => {
					if (typeof next === "string") {
						value = next;
						open = false;
					}
				}}
			/>
		</Popover.Content>
	</Popover.Root>
</div>
