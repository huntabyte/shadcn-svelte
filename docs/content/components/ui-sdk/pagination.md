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
</script>

## Installation

<UiSdkInstall name="pagination" />

## Usage

<ComponentPreview name="ui-sdk-pagination-demo" component={Demo}>

<div></div>

</ComponentPreview>

Pass `pageCount`, or pass `total` with `pageSize`. Page links take a page number starting at 1.
