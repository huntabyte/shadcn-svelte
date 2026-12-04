---
title: Table
description: A responsive table component.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/table-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-table-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="table" />

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Table from "$lib/components/ui/table/index.js";
</script>
```

```svelte showLineNumbers
<Table.Root>
  <Table.Caption>A list of your recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-[100px]">Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell class="font-medium">INV001</Table.Cell>
      <Table.Cell>Paid</Table.Cell>
      <Table.Cell>Credit Card</Table.Cell>
      <Table.Cell class="text-end">$250.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

## Composition

Use the following composition to build a `Table`:

```text
Table
├── TableCaption
├── TableHeader
│   └── TableRow
│       ├── TableHead
│       ├── TableHead
│       ├── TableHead
│       └── TableHead
├── TableBody
│   ├── TableRow
│   │   ├── TableCell
│   │   ├── TableCell
│   │   ├── TableCell
│   │   └── TableCell
│   └── TableRow
│       ├── TableCell
│       ├── TableCell
│       ├── TableCell
│       └── TableCell
└── TableFooter
```

## Footer

Use the `<Table.Footer />` component to add a footer to the table.

<ComponentPreview name="ui-sdk-table-footer">

<div></div>

</ComponentPreview>

## Actions

A table showing actions for each row using a `<DropdownMenu />` component.

<ComponentPreview name="ui-sdk-table-actions">

<div></div>

</ComponentPreview>

## Data Table

You can use the `<Table />` component to build more complex data tables. Combine it with [@tanstack/table](https://tanstack.com/table) to create tables with sorting, filtering and pagination.

See the [Data Table](/docs/components/data-table) documentation for more information.

You can also see an example of a data table in the [Tasks](/examples/tasks) demo.

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir` on the table container. Use `text-start` for textual columns and `text-end` for numeric columns when they should follow reading direction.

<ComponentPreview name="ui-sdk-table-rtl" direction="rtl" component={RtlExample} previewClassName="h-auto min-h-0">

<div></div>

</ComponentPreview>
