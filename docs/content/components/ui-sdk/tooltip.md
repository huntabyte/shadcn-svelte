---
title: Tooltip
description: A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/tooltip
  api: https://ui-sdk.dev/docs/svelte/components/tooltip#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/tooltip-demo.svelte";
	import TooltipSides from "$lib/registry/bases/ui-sdk/examples/tooltip-sides.svelte";
	import TooltipKeyboard from "$lib/registry/bases/ui-sdk/examples/tooltip-keyboard.svelte";
	import TooltipDisabled from "$lib/registry/bases/ui-sdk/examples/tooltip-disabled.svelte";
	import TooltipRtl from "$lib/registry/bases/ui-sdk/examples/tooltip-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-tooltip-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="tooltip" />

## Usage

Give the trigger its own accessible name. Use the tooltip to provide short supplementary information.

## Composition

A tooltip root contains its trigger and content. Use a focusable trigger so the description appears on keyboard focus as well as pointer hover. Set `delay` on the root to change the open delay.

## Side

Set `side` on `Tooltip.Content` to choose a preferred placement. The SDK can reposition the tooltip if it is near an edge.

<ComponentPreview name="ui-sdk-tooltip-sides" component={TooltipSides}>

<div></div>

</ComponentPreview>

## With Keyboard Shortcut

Use `Kbd` in the tooltip to display a shortcut. Register the shortcut with your application separately.

<ComponentPreview name="ui-sdk-tooltip-keyboard" component={TooltipKeyboard}>

<div></div>

</ComponentPreview>

## Disabled Button

A disabled native button cannot receive focus. Attach the tooltip to a wrapper if a pointer user should be able to hover for details, and include essential information in adjacent text.

<ComponentPreview name="ui-sdk-tooltip-disabled" component={TooltipDisabled}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-tooltip-rtl" direction="rtl" component={TooltipRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/tooltip#api-reference) lists the primitive options, callbacks, and state available to these components.
