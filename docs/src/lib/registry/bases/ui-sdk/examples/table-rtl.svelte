<script lang="ts">
	import * as Table from "$lib/registry/bases/ui-sdk/ui/table/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			paid: "Paid",
			credit: "Credit card",
			pending: "Pending",
			unpaid: "Unpaid",
			transfer: "Bank transfer",
			caption: "Your recent invoices.",
			invoice: "Invoice",
			status: "Status",
			method: "Method",
			amount: "Amount",
			total: "Total",
		},
		ar: {
			paid: "مدفوعة",
			credit: "بطاقة ائتمان",
			pending: "قيد الانتظار",
			unpaid: "غير مدفوعة",
			transfer: "تحويل مصرفي",
			caption: "قائمة بفواتيرك الأخيرة.",
			invoice: "الفاتورة",
			status: "الحالة",
			method: "الطريقة",
			amount: "المبلغ",
			total: "الإجمالي",
		},
		he: {
			paid: "שולמה",
			credit: "כרטיס אשראי",
			pending: "ממתינה",
			unpaid: "טרם שולמה",
			transfer: "העברה בנקאית",
			caption: "החשבוניות האחרונות שלכם.",
			invoice: "חשבונית",
			status: "מצב",
			method: "אמצעי תשלום",
			amount: "סכום",
			total: "סכום כולל",
		},
	};
	const t = $derived(translations[locale()]);

	const invoices = $derived([
		{
			invoice: "INV001",
			paymentStatus: t.paid,
			totalAmount: "$250.00",
			paymentMethod: t.credit,
		},
		{
			invoice: "INV002",
			paymentStatus: t.pending,
			totalAmount: "$150.00",
			paymentMethod: "PayPal",
		},
		{
			invoice: "INV003",
			paymentStatus: t.unpaid,
			totalAmount: "$350.00",
			paymentMethod: t.transfer,
		},
		{
			invoice: "INV004",
			paymentStatus: t.paid,
			totalAmount: "$450.00",
			paymentMethod: t.credit,
		},
		{
			invoice: "INV005",
			paymentStatus: t.paid,
			totalAmount: "$550.00",
			paymentMethod: "PayPal",
		},
		{
			invoice: "INV006",
			paymentStatus: t.pending,
			totalAmount: "$200.00",
			paymentMethod: t.transfer,
		},
		{
			invoice: "INV007",
			paymentStatus: t.unpaid,
			totalAmount: "$300.00",
			paymentMethod: t.credit,
		},
	]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<Table.Root>
		<Table.Caption>{t.caption}</Table.Caption>
		<Table.Header>
			<Table.Row>
				<Table.Head class="w-[100px]">{t.invoice}</Table.Head>
				<Table.Head>{t.status}</Table.Head>
				<Table.Head>{t.method}</Table.Head>
				<Table.Head class="text-end">{t.amount}</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each invoices as invoice (invoice.invoice)}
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
				<Table.Cell colspan={3}>{t.total}</Table.Cell>
				<Table.Cell class="text-end">$2,500.00</Table.Cell>
			</Table.Row>
		</Table.Footer>
	</Table.Root>
</div>
