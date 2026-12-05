<script lang="ts">
	import InfoIcon from "@tabler/icons-svelte/icons/info-circle";
	import * as Popover from "$lib/registry/bases/bits-ui/ui/popover/index.js";
	import * as Select from "$lib/registry/bases/bits-ui/ui/select/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Separator } from "$lib/registry/bases/bits-ui/ui/separator/index.js";
	import { rtlPreviewLocales, type RtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	let { locale = $bindable() }: { locale: RtlPreviewLocale } = $props();
	const label = $derived(rtlPreviewLocales.find((option) => option.value === locale)?.label);
</script>

<div data-slot="rtl-preview-toolbar" dir="ltr" class="flex h-16 items-center border-b px-4">
	<Select.Root type="single" bind:value={locale}>
		<Select.Trigger size="sm" class="w-36" aria-label="Preview language">
			<span data-slot="select-value">{label}</span>
		</Select.Trigger>
		<Select.Content dir="ltr" class="data-open:animate-none data-closed:animate-none">
			<Select.Group>
				{#each rtlPreviewLocales as option (option.value)}
					<Select.Item value={option.value} label={option.label} />
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
	<Popover.Root>
		<Popover.Trigger>
			{#snippet child({ props })}
				<Button {...props} variant="ghost" size="icon-sm" class="ms-auto size-7">
					<InfoIcon />
					<span class="sr-only">About the translations</span>
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content align="end" class="w-56 text-xs">
			<p>The translations illustrate how the component behaves in each language.</p>
			<Separator class="-mx-2.5 w-auto!" />
			<p lang="ar" dir="rtl">توضح الترجمات طريقة عمل المكوّن في كل لغة.</p>
			<Separator class="-mx-2.5 w-auto!" />
			<p lang="he" dir="rtl">התרגומים מדגימים כיצד הרכיב פועל בכל שפה.</p>
		</Popover.Content>
	</Popover.Root>
</div>
