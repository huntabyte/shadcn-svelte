---
title: Combobox
description: Autocomplete input with a list of suggestions.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/combobox
  api: https://ui-sdk.dev/docs/svelte/components/combobox#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/combobox-demo.svelte";
	import ComboboxRtlExample from "$lib/registry/bases/ui-sdk/examples/combobox-rtl-demo.svelte";
	import PreviewComboboxBasic from "$lib/registry/bases/ui-sdk/examples/combobox-basic-demo.svelte";
	import PreviewComboboxMultiple from "$lib/registry/bases/ui-sdk/examples/combobox-multiple-demo.svelte";
	import PreviewComboboxClear from "$lib/registry/bases/ui-sdk/examples/combobox-clear-demo.svelte";
	import PreviewComboboxGroups from "$lib/registry/bases/ui-sdk/examples/combobox-groups-demo.svelte";
	import PreviewComboboxInvalid from "$lib/registry/bases/ui-sdk/examples/combobox-invalid-demo.svelte";
	import PreviewComboboxDisabled from "$lib/registry/bases/ui-sdk/examples/combobox-disabled-demo.svelte";
	import PreviewComboboxAutoHighlight from "$lib/registry/bases/ui-sdk/examples/combobox-auto-highlight-demo.svelte";
	import PreviewComboboxPopup from "$lib/registry/bases/ui-sdk/examples/combobox-popup-demo.svelte";
	import PreviewComboboxInputGroup from "$lib/registry/bases/ui-sdk/examples/combobox-input-group-demo.svelte";
	import ComboboxCustom from "$lib/registry/bases/ui-sdk/examples/combobox-custom-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-combobox-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="combobox" />

## Usage

Render a `Combobox.Item` with a value and label for each option inside `Combobox.List`. The combobox filters the declared items as the user types. Keep the input visibly labeled or provide an accessible name.

## Composition

Compose the input, popup content, list, and items under `Combobox.Root`. Use `Combobox.Empty` to communicate an empty filter result.

### Simple

Use a labeled text input and one item per option.

### With chips

Use `Combobox.Chips`, `Combobox.Chip`, and `Combobox.ChipsInput` for a removable display of selected values.

### With groups and collection

Use `Combobox.Group` and `Combobox.Label` to break a visible list into sections.

## Multiple Selection

Set `multiple` on the root. Its selected value is an array in multiple mode.

## Basic

<ComponentPreview name="ui-sdk-combobox-basic-demo" component={PreviewComboboxBasic}>

<div></div>

</ComponentPreview>

## Multiple

<ComponentPreview name="ui-sdk-combobox-multiple-demo" component={PreviewComboboxMultiple}>

<div></div>

</ComponentPreview>

## Clear Button

<ComponentPreview name="ui-sdk-combobox-clear-demo" component={PreviewComboboxClear}>

<div></div>

</ComponentPreview>

## Groups

<ComponentPreview name="ui-sdk-combobox-groups-demo" component={PreviewComboboxGroups}>

<div></div>

</ComponentPreview>

## Custom Items

Use `value` for the stored ID and `label` for the text the combobox should match. The item can display additional context alongside that label.

<ComponentPreview name="ui-sdk-combobox-custom-demo" component={ComboboxCustom}>

<div></div>

</ComponentPreview>

## Invalid

<ComponentPreview name="ui-sdk-combobox-invalid-demo" component={PreviewComboboxInvalid}>

<div></div>

</ComponentPreview>

## Disabled

<ComponentPreview name="ui-sdk-combobox-disabled-demo" component={PreviewComboboxDisabled}>

<div></div>

</ComponentPreview>

## Auto Highlight

<ComponentPreview name="ui-sdk-combobox-auto-highlight-demo" component={PreviewComboboxAutoHighlight}>

<div></div>

</ComponentPreview>

## Popup

<ComponentPreview name="ui-sdk-combobox-popup-demo" component={PreviewComboboxPopup}>

<div></div>

</ComponentPreview>

## Input Group

<ComponentPreview name="ui-sdk-combobox-input-group-demo" component={PreviewComboboxInputGroup}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-combobox-rtl-demo" direction="rtl" component={ComboboxRtlExample} align="start">

<div></div>

</ComponentPreview>

## API Reference

Use the root options for selection, open state, and filtering. Use `Combobox.Input` for inline typing or compose a `Combobox.Trigger` when the input lives in the popup.
