---
title: Toggle
description: A two-state button that can be either on or off.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/toggle
  api: https://ui-sdk.dev/docs/svelte/components/toggle#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/toggle-demo.svelte";
	import ToggleOutline from "$lib/registry/bases/ui-sdk/examples/toggle-outline.svelte";
	import ToggleWithText from "$lib/registry/bases/ui-sdk/examples/toggle-with-text.svelte";
	import ToggleSizes from "$lib/registry/bases/ui-sdk/examples/toggle-sizes.svelte";
	import ToggleDisabled from "$lib/registry/bases/ui-sdk/examples/toggle-disabled.svelte";
	import ToggleRtl from "$lib/registry/bases/ui-sdk/examples/toggle-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-toggle-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="toggle" />

## Usage

Use `bind:pressed` to control the toggle. Use a stable accessible name so screen readers can announce the pressed state.

## Outline

Set `variant="outline"` for a bordered toggle.

<ComponentPreview name="ui-sdk-toggle-outline" component={ToggleOutline}>

<div></div>

</ComponentPreview>

## With Text

Place a visible label next to the icon. For an icon-only toggle, provide an accessible name through `aria-label`.

<ComponentPreview name="ui-sdk-toggle-with-text" component={ToggleWithText}>

<div></div>

</ComponentPreview>

## Size

Set `size` to `sm`, `default`, or `lg`.

<ComponentPreview name="ui-sdk-toggle-sizes" component={ToggleSizes}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` when users cannot change a setting.

<ComponentPreview name="ui-sdk-toggle-disabled" component={ToggleDisabled}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-toggle-rtl" component={ToggleRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/toggle#api-reference) lists the primitive options, callbacks, and state available to these components.
