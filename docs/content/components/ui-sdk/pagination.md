---
title: Pagination
description: Pagination with page navigation, next and previous links.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/pagination
  api: https://ui-sdk.dev/docs/svelte/components/pagination#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/pagination-demo.svelte";
	import PaginationSimple from "$lib/registry/bases/ui-sdk/examples/pagination-simple.svelte";
	import PaginationIconsOnly from "$lib/registry/bases/ui-sdk/examples/pagination-icons-only.svelte";
	import PaginationRtl from "$lib/registry/bases/ui-sdk/examples/pagination-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-pagination-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="pagination" />

## Usage

Pass `pageCount`, or pass `total` with `pageSize`. Page links take a page number starting at 1.

## Composition

Put page links, previous and next controls, and optional ellipses in `Pagination.Item` within `Pagination.Content`. Use `bind:page` for an in-place data view. Use `href` on page links when each page has a URL.

## Simple

For a small number of pages, render a link for each page. The active link is styled from the current page state.

<ComponentPreview name="ui-sdk-pagination-simple" component={PaginationSimple}>

<div></div>

</ComponentPreview>

## Icons Only

Use `Pagination.Previous` and `Pagination.Next` without children for compact navigation. The controls provide accessible names.

<ComponentPreview name="ui-sdk-pagination-icons-only" component={PaginationIconsOnly}>

<div></div>

</ComponentPreview>

## SvelteKit Routing

Render `Pagination.Link` with its destination `href` and drive `Pagination.Root`’s `page` from the current route. In SvelteKit, the anchor works with the normal client-side link navigation and remains usable without JavaScript.

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir="rtl"` on an ancestor to mirror the previous and next controls.

<ComponentPreview name="ui-sdk-pagination-rtl" direction="rtl" component={PaginationRtl}>

<div></div>

</ComponentPreview>
