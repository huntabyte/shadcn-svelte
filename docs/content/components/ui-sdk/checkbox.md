---
title: Checkbox
description: A control that allows the user to toggle between checked and not checked.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/checkbox
  api: https://ui-sdk.dev/docs/svelte/components/checkbox#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/checkbox-demo.svelte";
	import CheckboxInvalidExample from "$lib/registry/bases/ui-sdk/examples/checkbox-invalid-demo.svelte";
	import CheckboxBasicExample from "$lib/registry/bases/ui-sdk/examples/checkbox-basic-demo.svelte";
	import CheckboxDescriptionExample from "$lib/registry/bases/ui-sdk/examples/checkbox-description-demo.svelte";
	import CheckboxDisabledExample from "$lib/registry/bases/ui-sdk/examples/checkbox-disabled-demo.svelte";
	import CheckboxGroupExample from "$lib/registry/bases/ui-sdk/examples/checkbox-group-demo.svelte";
	import CheckboxTableExample from "$lib/registry/bases/ui-sdk/examples/checkbox-table-demo.svelte";
	import CheckboxRtlExample from "$lib/registry/bases/ui-sdk/examples/checkbox-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-checkbox-demo" component={Demo} previewClassName="h-80">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="checkbox" />

## Usage

Associate a visible label with the checkbox using `id` and `for`. Use `bind:checked` when the value is managed by your component.

## Checked State

Use `bind:checked` to read the current selection. Set `indeterminate` on a parent checkbox when some children are selected.

## Invalid State

Set `aria-invalid` on the control and use `aria-describedby` to associate its visible error.

<ComponentPreview name="ui-sdk-checkbox-invalid-demo" component={CheckboxInvalidExample}>

<div></div>

</ComponentPreview>

## Basic

<ComponentPreview name="ui-sdk-checkbox-basic-demo" component={CheckboxBasicExample}>

<div></div>

</ComponentPreview>

## Description

<ComponentPreview name="ui-sdk-checkbox-description-demo" component={CheckboxDescriptionExample}>

<div></div>

</ComponentPreview>

## Disabled

<ComponentPreview name="ui-sdk-checkbox-disabled-demo" component={CheckboxDisabledExample}>

<div></div>

</ComponentPreview>

## Group

<ComponentPreview name="ui-sdk-checkbox-group-demo" component={CheckboxGroupExample}>

<div></div>

</ComponentPreview>

## Table

<ComponentPreview name="ui-sdk-checkbox-table-demo" component={CheckboxTableExample} previewClassName="p-4 md:p-8">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-checkbox-rtl-demo" direction="rtl" component={CheckboxRtlExample} previewClassName="h-80">

<div></div>

</ComponentPreview>

## API Reference

`checked`, `disabled`, and `required` control the state. `name` and `value` determine how the checkbox contributes to form submission.
