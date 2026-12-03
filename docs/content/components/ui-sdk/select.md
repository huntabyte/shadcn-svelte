---
title: Select
description: Displays a list of options for the user to pick from—triggered by a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/select
  api: https://ui-sdk.dev/docs/svelte/components/select#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/select-demo.svelte";
	import SelectAlignItem from "$lib/registry/bases/ui-sdk/examples/select-align-item.svelte";
	import SelectGroups from "$lib/registry/bases/ui-sdk/examples/select-groups.svelte";
	import SelectScrollable from "$lib/registry/bases/ui-sdk/examples/select-scrollable.svelte";
	import SelectDisabled from "$lib/registry/bases/ui-sdk/examples/select-disabled.svelte";
	import SelectInvalid from "$lib/registry/bases/ui-sdk/examples/select-invalid.svelte";
	import SelectRtl from "$lib/registry/bases/ui-sdk/examples/select-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-select-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="select" />

## Usage

Declare the available options in `items` so the SDK can display the selected label. Keep the visible list within `Select.Content`.

## Composition

Put a `Select.Value` inside `Select.Trigger`, and render options inside `Select.Content`. Use `defaultValue` for an initial selection or `bind:value` to control it.

## Align Item With Trigger

By default the popup aligns the selected item with the trigger. Pass `alignItemWithTrigger={false}` on the content to position the popup beside the trigger instead.

<ComponentPreview name="ui-sdk-select-align-item" component={SelectAlignItem}>

<div></div>

</ComponentPreview>

## Groups

Use `Select.Group` and `Select.Label` to group options. Add a separator between groups when helpful.

<ComponentPreview name="ui-sdk-select-groups" component={SelectGroups}>

<div></div>

</ComponentPreview>

## Scrollable

The popup scrolls when its options exceed the space available. Keep the list ordered so typeahead and the arrow keys can reach every item.

<ComponentPreview name="ui-sdk-select-scrollable" component={SelectScrollable}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` on `Select.Root` to prevent opening the popup. Individual items can also be disabled.

<ComponentPreview name="ui-sdk-select-disabled" component={SelectDisabled}>

<div></div>

</ComponentPreview>

## Invalid

Set `aria-invalid` on the trigger and associate the error message with the trigger using `aria-describedby`.

<ComponentPreview name="ui-sdk-select-invalid" component={SelectInvalid}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-select-rtl" component={SelectRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/select#api-reference) lists the primitive options, callbacks, and state available to these components.
