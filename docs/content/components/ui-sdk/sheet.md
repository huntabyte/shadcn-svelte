---
title: Sheet
description: Extends the Dialog component to display content that complements the main content of the screen.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/dialog
  api: https://ui-sdk.dev/docs/svelte/components/dialog#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/sheet-demo.svelte";
</script>

## Installation

<UiSdkInstall name="sheet" />

## Usage

<ComponentPreview name="ui-sdk-sheet-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use `side` on the content to choose the edge. Name the sheet with `Sheet.Title` and describe it with `Sheet.Description`.
