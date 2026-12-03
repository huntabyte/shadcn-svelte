---
title: Toggle Group
description: A set of two-state buttons that can be toggled on or off.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/toggle
  api: https://ui-sdk.dev/docs/svelte/components/toggle#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/toggle-group-demo.svelte";
	import ToggleGroupOutline from "$lib/registry/bases/ui-sdk/examples/toggle-group-outline.svelte";
	import ToggleGroupSizes from "$lib/registry/bases/ui-sdk/examples/toggle-group-sizes.svelte";
	import ToggleGroupSpacing from "$lib/registry/bases/ui-sdk/examples/toggle-group-spacing.svelte";
	import ToggleGroupVertical from "$lib/registry/bases/ui-sdk/examples/toggle-group-vertical.svelte";
	import ToggleGroupDisabled from "$lib/registry/bases/ui-sdk/examples/toggle-group-disabled.svelte";
	import ToggleGroupFontWeightSelector from "$lib/registry/bases/ui-sdk/examples/toggle-group-font-weight-selector.svelte";
	import ToggleGroupRtl from "$lib/registry/bases/ui-sdk/examples/toggle-group-rtl.svelte";
</script>

## Installation

<UiSdkInstall name="toggle-group" />

## Usage

<ComponentPreview name="ui-sdk-toggle-group-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Composition

Place `ToggleGroup.Item` elements inside the root. Group values are arrays, including when only one toggle can be pressed. Use `multiple` to allow multiple pressed items.

## Outline

Set `variant="outline"` on the root to share the outline style across the group.

<ComponentPreview name="ui-sdk-toggle-group-outline" component={ToggleGroupOutline}>

<div></div>

</ComponentPreview>

## Size

Set `size` on the root to size the items consistently.

<ComponentPreview name="ui-sdk-toggle-group-sizes" component={ToggleGroupSizes}>

<div></div>

</ComponentPreview>

## Spacing

Use `spacing` to control the gap between items in Tailwind spacing units. Set it to 0 for a joined group.

<ComponentPreview name="ui-sdk-toggle-group-spacing" component={ToggleGroupSpacing}>

<div></div>

</ComponentPreview>

## Vertical

Set `orientation="vertical"` to stack the controls and navigate them with Up and Down.

<ComponentPreview name="ui-sdk-toggle-group-vertical" component={ToggleGroupVertical}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` on an individual item or on the root for the entire group.

<ComponentPreview name="ui-sdk-toggle-group-disabled" component={ToggleGroupDisabled}>

<div></div>

</ComponentPreview>

## Custom

Use item classes to create visual previews for the available choices, and keep the selected values synchronized with application state.

<ComponentPreview name="ui-sdk-toggle-group-font-weight-selector" component={ToggleGroupFontWeightSelector}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-toggle-group-rtl" component={ToggleGroupRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/toggle-group#api-reference) lists the primitive options, callbacks, and state available to these components.
