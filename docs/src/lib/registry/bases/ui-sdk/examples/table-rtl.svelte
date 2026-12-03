<script lang="ts">
	import * as Table from "$lib/registry/bases/ui-sdk/ui/table/index.js";

	const invoices = [
		{
			invoice: "INV001",
			paymentStatus: "مدفوعة",
			totalAmount: "$250.00",
			paymentMethod: "بطاقة ائتمان",
		},
		{
			invoice: "INV002",
			paymentStatus: "قيد الانتظار",
			totalAmount: "$150.00",
			paymentMethod: "PayPal",
		},
		{
			invoice: "INV003",
			paymentStatus: "غير مدفوعة",
			totalAmount: "$350.00",
			paymentMethod: "تحويل مصرفي",
		},
		{
			invoice: "INV004",
			paymentStatus: "مدفوعة",
			totalAmount: "$450.00",
			paymentMethod: "بطاقة ائتمان",
		},
		{
			invoice: "INV005",
			paymentStatus: "مدفوعة",
			totalAmount: "$550.00",
			paymentMethod: "PayPal",
		},
		{
			invoice: "INV006",
			paymentStatus: "قيد الانتظار",
			totalAmount: "$200.00",
			paymentMethod: "تحويل مصرفي",
		},
		{
			invoice: "INV007",
			paymentStatus: "غير مدفوعة",
			totalAmount: "$300.00",
			paymentMethod: "بطاقة ائتمان",
		},
	];
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Table.Root>
		<Table.Caption>قائمة بفواتيرك الأخيرة.</Table.Caption>
		<Table.Header>
			<Table.Row>
				<Table.Head class="w-[100px]">الفاتورة</Table.Head>
				<Table.Head>الحالة</Table.Head>
				<Table.Head>الطريقة</Table.Head>
				<Table.Head class="text-end">المبلغ</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each invoices as invoice (invoice)}
				<Table.Row>
					<Table.Cell class="font-medium">{invoice.invoice}</Table.Cell>
					<Table.Cell>{invoice.paymentStatus}</Table.Cell>
					<Table.Cell>{invoice.paymentMethod}</Table.Cell>
					<Table.Cell class="text-end">{invoice.totalAmount}</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
		<Table.Footer>
			<Table.Row>
				<Table.Cell colspan={3}>الإجمالي</Table.Cell>
				<Table.Cell class="text-end">$2,500.00</Table.Cell>
			</Table.Row>
		</Table.Footer>
	</Table.Root>
</div>
