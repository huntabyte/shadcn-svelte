<script lang="ts">
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	let page = $state(2);

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			results: "Results pages",
			previous: "Previous",
			previousPage: "Previous page",
			next: "Next",
			nextPage: "Next page",
			page: "Page",
		},
		ar: {
			results: "صفحات النتائج",
			previous: "السابق",
			previousPage: "الصفحة السابقة",
			next: "التالي",
			nextPage: "الصفحة التالية",
			page: "الصفحة",
		},
		he: {
			results: "דפי תוצאות",
			previous: "הקודם",
			previousPage: "העמוד הקודם",
			next: "הבא",
			nextPage: "העמוד הבא",
			page: "עמוד",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
	const number = $derived(new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale()));
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Pagination.Root pageCount={8} bind:page aria-label={copy.results}>
		<Pagination.Content>
			<Pagination.Item>
				<Pagination.Previous text={copy.previous} aria-label={copy.previousPage} />
			</Pagination.Item>
			{#each [1, 2, 3] as item (item)}
				<Pagination.Item>
					<Pagination.Link page={item} aria-label={`${copy.page} ${number.format(item)}`}>
						{number.format(item)}
					</Pagination.Link>
				</Pagination.Item>
			{/each}
			<Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
			<Pagination.Item>
				<Pagination.Next text={copy.next} aria-label={copy.nextPage} />
			</Pagination.Item>
		</Pagination.Content>
	</Pagination.Root>
</div>
