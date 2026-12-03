<script lang="ts">
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";

	const number = new Intl.NumberFormat("ar-EG");
	let page = $state(2);
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Pagination.Root pageCount={8} bind:page aria-label="صفحات النتائج">
		<Pagination.Content>
			<Pagination.Item>
				<Pagination.Previous text="السابق" aria-label="الصفحة السابقة" />
			</Pagination.Item>
			{#each [1, 2, 3] as item (item)}
				<Pagination.Item>
					<Pagination.Link page={item} aria-label={`الصفحة ${number.format(item)}`}>
						{number.format(item)}
					</Pagination.Link>
				</Pagination.Item>
			{/each}
			<Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
			<Pagination.Item>
				<Pagination.Next text="التالي" aria-label="الصفحة التالية" />
			</Pagination.Item>
		</Pagination.Content>
	</Pagination.Root>
</div>
