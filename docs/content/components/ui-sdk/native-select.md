---
title: Native Select
description: A styled native HTML select element with consistent design system integration.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/native-select-demo.svelte";
	import NativeSelectGroups from "$lib/registry/bases/ui-sdk/examples/native-select-groups.svelte";
	import NativeSelectDisabled from "$lib/registry/bases/ui-sdk/examples/native-select-disabled.svelte";
	import NativeSelectInvalid from "$lib/registry/bases/ui-sdk/examples/native-select-invalid.svelte";
	import NativeSelectRtl from "$lib/registry/bases/ui-sdk/examples/native-select-rtl.svelte";
</script>

## Installation

<UiSdkInstall name="native-select" />

## Usage

<ComponentPreview name="ui-sdk-native-select-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Composition

Use `NativeSelect.Root` with `NativeSelect.Option` children. Wrap related options in `NativeSelect.OptGroup` and give the group a `label`. Give the select an associated `<label>` or an accessible name.

## Groups

Use `NativeSelect.OptGroup` to add category headings to a long list of choices.

<ComponentPreview name="ui-sdk-native-select-groups" component={NativeSelectGroups}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` on the select to disable the control. Set it on an option to prevent selection of that option.

<ComponentPreview name="ui-sdk-native-select-disabled" component={NativeSelectDisabled}>

<div></div>

</ComponentPreview>

## Invalid

Set `aria-invalid` when validation fails and use `aria-describedby` to associate any error message.

<ComponentPreview name="ui-sdk-native-select-invalid" component={NativeSelectInvalid}>

<div></div>

</ComponentPreview>

## Native Select vs Select

Native Select uses the browser and operating system option picker, including the platform picker on mobile. [Select](/docs/components/ui-sdk/select) supports richer option content and a styled popup.

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-native-select-rtl" component={NativeSelectRtl}>

<div></div>

</ComponentPreview>

## API Reference

### NativeSelect.Root

Accepts native select attributes such as `name`, `required`, `disabled`, and `aria-invalid`. Bind `value` when the selected option belongs to application state.

### NativeSelect.Option

Accepts the native option attributes, including `value` and `disabled`.

### NativeSelect.OptGroup

Accepts the native option group attributes. Pass a `label` to identify the options within it.
