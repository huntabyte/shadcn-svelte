---
title: Tabs
description: A set of layered sections of content—known as tab panels—that are displayed one at a time.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/tabs
  api: https://ui-sdk.dev/docs/svelte/components/tabs#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/tabs-demo.svelte";
	import TabsLine from "$lib/registry/bases/ui-sdk/examples/tabs-line.svelte";
	import TabsVertical from "$lib/registry/bases/ui-sdk/examples/tabs-vertical.svelte";
	import TabsDisabled from "$lib/registry/bases/ui-sdk/examples/tabs-disabled.svelte";
	import TabsIcons from "$lib/registry/bases/ui-sdk/examples/tabs-icons.svelte";
	import TabsRtl from "$lib/registry/bases/ui-sdk/examples/tabs-rtl.svelte";
</script>

## Installation

<UiSdkInstall name="tabs" />

## Usage

<ComponentPreview name="ui-sdk-tabs-demo" component={Demo}>

<div></div>

</ComponentPreview>

Pair each trigger and content panel with the same value. Pass `defaultValue` to select the initial panel.

## Composition

Use `Tabs.List` for the tab triggers and `Tabs.Content` for each panel. A trigger and its panel share a value. Set `defaultValue` for the initial tab or use `bind:value` to control selection.

## Line

Set `variant="line"` on `Tabs.List` for an underline instead of the filled tab bar.

<ComponentPreview name="ui-sdk-tabs-line" component={TabsLine}>

<div></div>

</ComponentPreview>

## Vertical

Set `orientation="vertical"` on the root to arrange the list vertically and use Up and Down to move between its tabs.

<ComponentPreview name="ui-sdk-tabs-vertical" component={TabsVertical}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` on a trigger when its panel is unavailable.

<ComponentPreview name="ui-sdk-tabs-disabled" component={TabsDisabled}>

<div></div>

</ComponentPreview>

## Icons

Add an icon to a trigger alongside its label. For an icon-only trigger, supply an accessible name.

<ComponentPreview name="ui-sdk-tabs-icons" component={TabsIcons}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-tabs-rtl" component={TabsRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/tabs#api-reference) lists the primitive options, callbacks, and state available to these components.
