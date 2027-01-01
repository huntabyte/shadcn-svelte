<script lang="ts">
	import ArrowUpDownIcon from "@lucide/svelte/icons/arrow-up-down";
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import EllipsisIcon from "@lucide/svelte/icons/ellipsis";
	import {
		FlexRender,
		type RowSelectionState,
		columnFilteringFeature,
		columnVisibilityFeature,
		createColumnHelper,
		createFilteredRowModel,
		createPaginatedRowModel,
		createSortedRowModel,
		createTable,
		createTableState,
		filterFn_includesString,
		renderComponent,
		renderSnippet,
		rowPaginationFeature,
		rowSelectionFeature,
		rowSortingFeature,
		sortFn_alphanumeric,
		sortFn_text,
		tableFeatures,
	} from "@tanstack/svelte-table";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import * as Table from "$lib/registry/bases/ui-sdk/ui/table/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";
	import DataTableCheckbox from "./data-table/data-table-checkbox.svelte";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				selectAll: "Select all rows on this page",
				selectRow: "Select row",
				payments: "Payments",
				status: "Status",
				email: "Email",
				amount: "Amount",
				pending: "Pending",
				processing: "Processing",
				success: "Successful",
				failed: "Failed",
				filter: "Filter email addresses…",
				columns: "Columns",
				empty: "No results.",
				previous: "Previous",
				next: "Next",
				openMenu: "Open actions menu",
				actions: "Actions",
				copy: "Copy payment ID",
				customer: "View customer",
				payment: "View payment details",
			},
			ar: {
				selectAll: "تحديد كل الصفوف في هذه الصفحة",
				selectRow: "تحديد صف",
				payments: "المدفوعات",
				status: "الحالة",
				email: "البريد الإلكتروني",
				amount: "المبلغ",
				pending: "قيد الانتظار",
				processing: "قيد المعالجة",
				success: "تمت بنجاح",
				failed: "فشل",
				filter: "تصفية عناوين البريد…",
				columns: "الأعمدة",
				empty: "لا توجد نتائج.",
				previous: "السابق",
				next: "التالي",
				openMenu: "افتح قائمة الإجراءات",
				actions: "الإجراءات",
				copy: "نسخ معرّف الدفع",
				customer: "عرض العميل",
				payment: "عرض تفاصيل الدفع",
			},
			he: {
				selectAll: "בחירת כל השורות בדף זה",
				selectRow: "בחירת שורה",
				payments: "תשלומים",
				status: "סטטוס",
				email: "דוא״ל",
				amount: "סכום",
				pending: "ממתין",
				processing: "בעיבוד",
				success: "הושלם",
				failed: "נכשל",
				filter: "סינון כתובות דוא״ל…",
				columns: "עמודות",
				empty: "אין תוצאות.",
				previous: "הקודם",
				next: "הבא",
				openMenu: "פתיחת תפריט הפעולות",
				actions: "פעולות",
				copy: "העתקת מזהה התשלום",
				customer: "הצגת הלקוח",
				payment: "הצגת פרטי התשלום",
			},
		}[locale()]
	);

	type Payment = {
		id: string;
		amount: number;
		status: "pending" | "processing" | "success" | "failed";
		email: string;
	};

	// New in v9: declare the features this table uses — anything you don't
	// register is tree-shaken out of the bundle.
	const features = tableFeatures({
		columnFilteringFeature,
		columnVisibilityFeature,
		rowPaginationFeature,
		rowSelectionFeature,
		rowSortingFeature,
		filteredRowModel: createFilteredRowModel(),
		paginatedRowModel: createPaginatedRowModel(),
		sortedRowModel: createSortedRowModel(),
		filterFns: { includesString: filterFn_includesString },
		sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
	});

	const columnHelper = createColumnHelper<typeof features, Payment>();

	const data: Payment[] = [
		{
			id: "m5gr84i9",
			amount: 316,
			status: "success",
			email: "ken99@example.com",
		},
		{
			id: "3u1reuv4",
			amount: 242,
			status: "success",
			email: "Abe45@example.com",
		},
		{
			id: "derv1ws0",
			amount: 837,
			status: "processing",
			email: "Monserrat44@example.com",
		},
		{
			id: "5kma53ae",
			amount: 874,
			status: "success",
			email: "Silas22@example.com",
		},
		{
			id: "bhqecj4p",
			amount: 721,
			status: "failed",
			email: "carmella@example.com",
		},
	];

	const columns = columnHelper.columns([
		columnHelper.display({
			id: "select",
			header: ({ table }) =>
				renderComponent(DataTableCheckbox, {
					checked: table.getIsAllPageRowsSelected()
						? true
						: table.getIsSomePageRowsSelected()
							? "indeterminate"
							: false,
					onCheckedChange: (value) => table.toggleAllPageRowsSelected(value === true),
					"aria-label": text.selectAll,
				}),
			cell: ({ row }) =>
				renderComponent(DataTableCheckbox, {
					checked: row.getIsSelected(),
					onCheckedChange: (value) => row.toggleSelected(value === true),
					"aria-label": `${text.selectRow}: ${row.original.email}`,
				}),
			enableSorting: false,
			enableHiding: false,
		}),
		columnHelper.accessor("status", {
			header: () => text.status,
			cell: ({ row }) => text[row.original.status],
		}),
		columnHelper.accessor("email", {
			header: ({ column }) => renderSnippet(EmailHeader, column.getToggleSortingHandler()),
			cell: ({ row }) => renderSnippet(EmailCell, row.original.email),
		}),
		columnHelper.accessor("amount", {
			header: () => renderSnippet(AmountHeader),
			cell: ({ row }) => renderSnippet(AmountCell, row.original.amount),
		}),
		columnHelper.display({
			id: "actions",
			enableHiding: false,
			cell: ({ row }) => renderSnippet(Actions, row.original.id),
		}),
	]);

	const numberLocale = $derived(locale() === "ar" ? "ar-EG" : locale());
	const currency = $derived(
		new Intl.NumberFormat(numberLocale, { style: "currency", currency: "USD" })
	);
	const number = $derived(new Intl.NumberFormat(numberLocale));
	const columnLabels = $derived({ status: text.status, email: text.email, amount: text.amount });

	function selectionSummary(selected: number, total: number) {
		const selectedCount = number.format(selected);
		const totalCount = number.format(total);
		return {
			en: selectedCount + " of " + totalCount + " rows selected.",
			ar: "تم تحديد " + selectedCount + " من أصل " + totalCount + " صفوف.",
			he: "נבחרו " + selectedCount + " מתוך " + totalCount + " שורות.",
		}[locale()];
	}

	// Keep row selection outside the table so the rest of the app can read or update it.
	const [rowSelection, setRowSelection] = createTableState<RowSelectionState>({});

	// v9 manages the rest of its state internally — reads like
	// `table.getRowModel()` are rune-reactive, so no `$state` mirrors are needed.
	const table = createTable({
		features,
		get data() {
			return data;
		},
		columns,
		state: {
			get rowSelection() {
				return rowSelection();
			},
		},
		onRowSelectionChange: setRowSelection,
	});
</script>

{#snippet EmailHeader(sort: ((event: unknown) => void) | undefined)}
	<Button variant="ghost" onclick={sort}>{text.email}<ArrowUpDownIcon /></Button>
{/snippet}

{#snippet EmailCell(email: string)}
	<div class="lowercase"><bdi>{email}</bdi></div>
{/snippet}

{#snippet AmountHeader()}
	<div class="text-end">{text.amount}</div>
{/snippet}

{#snippet AmountCell(amount: number)}
	<div class="text-end font-medium">{currency.format(amount)}</div>
{/snippet}

{#snippet Actions(id: string)}
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet render({ props })}
				<Button {...props} variant="ghost" size="icon-xs" aria-label={text.openMenu}>
					<EllipsisIcon />
				</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="end" class="w-44">
			<DropdownMenu.Group>
				<DropdownMenu.Label>{text.actions}</DropdownMenu.Label>
				<DropdownMenu.Item value="copy" onSelect={() => navigator.clipboard.writeText(id)}
					>{text.copy}</DropdownMenu.Item
				>
			</DropdownMenu.Group>
			<DropdownMenu.Separator />
			<DropdownMenu.Group>
				<DropdownMenu.Item value="customer">{text.customer}</DropdownMenu.Item>
				<DropdownMenu.Item value="payment">{text.payment}</DropdownMenu.Item>
			</DropdownMenu.Group>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
{/snippet}

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<div class="w-full">
		<div class="flex items-center py-4">
			<Input
				aria-label={text.filter}
				placeholder={text.filter}
				value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
				oninput={(e) => table.getColumn("email")?.setFilterValue(e.currentTarget.value)}
				onchange={(e) => {
					table.getColumn("email")?.setFilterValue(e.currentTarget.value);
				}}
				class="max-w-sm"
			/>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet render({ props })}
						<Button {...props} variant="outline" class="ms-auto">
							{text.columns}
							<ChevronDownIcon />
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" class="w-44">
					<DropdownMenu.Group>
						{#each table.getAllColumns().filter((col) => col.getCanHide()) as column (column.id)}
							<DropdownMenu.CheckboxItem
								value={column.id}
								class="capitalize"
								bind:checked={() => column.getIsVisible(), (v) => column.toggleVisibility(!!v)}
							>
								{columnLabels[column.id as keyof typeof columnLabels] ?? column.id}
							</DropdownMenu.CheckboxItem>
						{/each}
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</div>
		<div class="overflow-hidden rounded-md border">
			<Table.Root aria-label={text.payments}>
				<Table.Header>
					{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
						<Table.Row>
							{#each headerGroup.headers as header (header.id)}
								{@const sortDirection = header.column.getIsSorted()}
								<Table.Head
									scope="col"
									aria-sort={sortDirection === "asc"
										? "ascending"
										: sortDirection === "desc"
											? "descending"
											: undefined}
								>
									{#if !header.isPlaceholder}
										<FlexRender {header} />
									{/if}
								</Table.Head>
							{/each}
						</Table.Row>
					{/each}
				</Table.Header>
				<Table.Body>
					{#each table.getRowModel().rows as row (row.id)}
						<Table.Row data-state={row.getIsSelected() && "selected"}>
							{#each row.getVisibleCells() as cell (cell.id)}
								<Table.Cell>
									<FlexRender {cell} />
								</Table.Cell>
							{/each}
						</Table.Row>
					{:else}
						<Table.Row>
							<Table.Cell colspan={columns.length} class="h-24 text-center">{text.empty}</Table.Cell
							>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</div>
		<div class="flex items-center justify-end space-x-2 py-4">
			<div class="flex-1 text-sm text-muted-foreground" role="status">
				{selectionSummary(
					table.getFilteredSelectedRowModel().rows.length,
					table.getFilteredRowModel().rows.length
				)}
			</div>
			<div class="space-x-2">
				<Button
					variant="outline"
					size="sm"
					onclick={() => table.previousPage()}
					disabled={!table.getCanPreviousPage()}
				>
					{text.previous}
				</Button>
				<Button
					variant="outline"
					size="sm"
					onclick={() => table.nextPage()}
					disabled={!table.getCanNextPage()}
				>
					{text.next}
				</Button>
			</div>
		</div>
	</div>
</div>
