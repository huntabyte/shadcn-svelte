---
title: Scroll Area
description: Augments native scroll functionality for custom, cross-browser styling.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/scroll-area
  api: https://ui-sdk.dev/docs/svelte/components/scroll-area#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/scroll-area-demo.svelte";
	import ScrollAreaHorizontal from "$lib/registry/bases/ui-sdk/examples/scroll-area-horizontal.svelte";
	import ScrollAreaRtl from "$lib/registry/bases/ui-sdk/examples/scroll-area-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-scroll-area-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="scroll-area" />

## Usage

## Composition

Place the scrollable content inside `ScrollArea` and constrain its height or width. The styled root renders the viewport and scrollbar for the requested orientation.

## Horizontal

Set `orientation="horizontal"` and give the contents a width larger than the viewport. Use a horizontal scrollbar when users need a visible affordance for content beyond the edge.

<ComponentPreview name="ui-sdk-scroll-area-horizontal" component={ScrollAreaHorizontal}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-scroll-area-rtl" direction="rtl" component={ScrollAreaRtl} previewClassName="h-auto min-h-0">

<div></div>

</ComponentPreview>

## API Reference

For a scroll area with no focusable content, pass `viewportProps={{ tabindex: 0, role: "region", "aria-label": "Tags" }}` so keyboard users can focus the scroller.

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/scroll-area#api-reference) lists the primitive options, callbacks, and state available to these components.
