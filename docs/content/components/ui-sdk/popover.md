---
title: Popover
description: Displays rich content in a portal, triggered by a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/popover
  api: https://ui-sdk.dev/docs/svelte/components/popover#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/popover-demo.svelte";
	import PopoverBasic from "$lib/registry/bases/ui-sdk/examples/popover-basic.svelte";
	import PopoverAlignments from "$lib/registry/bases/ui-sdk/examples/popover-alignments.svelte";
	import PopoverForm from "$lib/registry/bases/ui-sdk/examples/popover-form.svelte";
	import PopoverRtl from "$lib/registry/bases/ui-sdk/examples/popover-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-popover-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="popover" />

## Usage

Use `Popover.Title` and `Popover.Description` to name and describe the popup. For a popup without a visible title, give `Popover.Content` an `aria-label` if its trigger text does not identify the content.

Place the trigger and panel in the same popover root. Use `side` and `align` on the content to set its preferred placement.

## Composition

Place a trigger and content inside `Popover.Root`. Use `Header`, `Title`, and `Description` to label the popup, and use `Close` for an explicit dismiss action.

## Basic

Use a title and description for a compact panel of supplementary information.

<ComponentPreview name="ui-sdk-popover-basic" component={PopoverBasic}>

<div></div>

</ComponentPreview>

## Align

Set `align` to `start`, `center`, or `end`. Use `side` to place the panel above, below, or to either side of the trigger.

<ComponentPreview name="ui-sdk-popover-alignments" component={PopoverAlignments}>

<div></div>

</ComponentPreview>

## With Form

Put the fields inside the content and label each field. Keep the fields within the same form as their submit button.

<ComponentPreview name="ui-sdk-popover-form" component={PopoverForm}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-popover-rtl" direction="rtl" component={PopoverRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/popover#api-reference) lists the primitive options, callbacks, and state available to these components.
