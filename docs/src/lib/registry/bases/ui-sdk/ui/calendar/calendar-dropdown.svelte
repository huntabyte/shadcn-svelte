<script lang="ts">
	import { CalendarMonthSelect, CalendarYearSelect } from "@ui-sdk/svelte/calendar";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";

	let { kind }: { kind: "month" | "year" } = $props();
	const Select = $derived(kind === "month" ? CalendarMonthSelect : CalendarYearSelect);
	const name = $derived(kind === "month" ? "Month" : "Year");
</script>

<Select aria-label={name} class="absolute inset-0 bg-popover opacity-0">
	{#snippet render({ props, state, children })}
		<span class="cn-calendar-dropdown-root relative rounded-(--cell-radius)">
			<select {...props} aria-label={name}>
				{@render children?.(state)}
			</select>
			<span
				aria-hidden="true"
				class="cn-calendar-caption-label flex items-center gap-1 rounded-(--cell-radius) text-sm font-medium select-none [&>svg]:size-3.5 [&>svg]:text-muted-foreground"
			>
				{state.options.find((option) => option.value === state.value)?.label ?? state.value}
				<IconPlaceholder
					lucide="ChevronDownIcon"
					tabler="IconChevronDown"
					hugeicons="ArrowDownIcon"
					phosphor="CaretDownIcon"
					remixicon="RiArrowDownSLine"
					class="size-4"
				/>
			</span>
		</span>
	{/snippet}
</Select>
