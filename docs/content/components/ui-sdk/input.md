---
title: Input
description: A text input component for forms and user data entry with built-in styling and accessibility features.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/input
  api: https://ui-sdk.dev/docs/svelte/components/input#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/input-demo.svelte";
	import InputBasicExample from "$lib/registry/bases/ui-sdk/examples/input-basic-demo.svelte";
	import InputFieldExample from "$lib/registry/bases/ui-sdk/examples/input-field-demo.svelte";
	import InputFieldgroupExample from "$lib/registry/bases/ui-sdk/examples/input-fieldgroup-demo.svelte";
	import InputDisabledExample from "$lib/registry/bases/ui-sdk/examples/input-disabled-demo.svelte";
	import InputInvalidExample from "$lib/registry/bases/ui-sdk/examples/input-invalid-demo.svelte";
	import InputFileExample from "$lib/registry/bases/ui-sdk/examples/input-file-demo.svelte";
	import InputInlineExample from "$lib/registry/bases/ui-sdk/examples/input-inline-demo.svelte";
	import InputGridExample from "$lib/registry/bases/ui-sdk/examples/input-grid-demo.svelte";
	import InputRequiredExample from "$lib/registry/bases/ui-sdk/examples/input-required-demo.svelte";
	import InputBadgeExample from "$lib/registry/bases/ui-sdk/examples/input-badge-demo.svelte";
	import InputInputGroupExample from "$lib/registry/bases/ui-sdk/examples/input-input-group-demo.svelte";
	import InputButtonGroupExample from "$lib/registry/bases/ui-sdk/examples/input-button-group-demo.svelte";
	import InputFormExample from "$lib/registry/bases/ui-sdk/examples/input-form-demo.svelte";
	import InputRtlExample from "$lib/registry/bases/ui-sdk/examples/input-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-input-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="input" />

## Usage

Use a visible label or another accessible name for each input. Bind `value` to read and update the value.

## Basic

<ComponentPreview name="ui-sdk-input-basic-demo" component={InputBasicExample}>

<div></div>

</ComponentPreview>

## Field

<ComponentPreview name="ui-sdk-input-field-demo" component={InputFieldExample}>

<div></div>

</ComponentPreview>

## Field Group

<ComponentPreview name="ui-sdk-input-fieldgroup-demo" component={InputFieldgroupExample}>

<div></div>

</ComponentPreview>

## Disabled

<ComponentPreview name="ui-sdk-input-disabled-demo" component={InputDisabledExample}>

<div></div>

</ComponentPreview>

## Invalid

<ComponentPreview name="ui-sdk-input-invalid-demo" component={InputInvalidExample}>

<div></div>

</ComponentPreview>

## File

<ComponentPreview name="ui-sdk-input-file-demo" component={InputFileExample}>

<div></div>

</ComponentPreview>

## Inline

<ComponentPreview name="ui-sdk-input-inline-demo" component={InputInlineExample}>

<div></div>

</ComponentPreview>

## Grid

<ComponentPreview name="ui-sdk-input-grid-demo" component={InputGridExample}>

<div></div>

</ComponentPreview>

## Required

<ComponentPreview name="ui-sdk-input-required-demo" component={InputRequiredExample}>

<div></div>

</ComponentPreview>

## Badge

<ComponentPreview name="ui-sdk-input-badge-demo" component={InputBadgeExample}>

<div></div>

</ComponentPreview>

## Input Group

<ComponentPreview name="ui-sdk-input-input-group-demo" component={InputInputGroupExample}>

<div></div>

</ComponentPreview>

## Button Group

<ComponentPreview name="ui-sdk-input-button-group-demo" component={InputButtonGroupExample}>

<div></div>

</ComponentPreview>

## Form

<ComponentPreview name="ui-sdk-input-form-demo" component={InputFormExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-input-rtl-demo" direction="rtl" component={InputRtlExample} previewClassName="*:max-w-xs">

<div></div>

</ComponentPreview>
