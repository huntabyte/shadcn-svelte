---
title: Accordion
description: A vertically stacked set of interactive headings that each reveal a section of content.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/accordion
  api: https://ui-sdk.dev/docs/svelte/components/accordion#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/accordion-demo.svelte";
</script>

## Installation

<UiSdkInstall name="accordion" />

## Usage

<ComponentPreview name="ui-sdk-accordion-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use a unique `value` for each item. Pass an array to `defaultValue` for the initially open items, or bind `value` to control them. Set `multiple` to keep more than one item open.
