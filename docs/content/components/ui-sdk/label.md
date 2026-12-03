---
title: Label
description: Renders an accessible label associated with controls.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/label
  api: https://ui-sdk.dev/docs/svelte/components/label#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/label-demo.svelte";
	import FieldExample from "$lib/registry/bases/ui-sdk/examples/field-demo.svelte";
	import LabelRtlExample from "$lib/registry/bases/ui-sdk/examples/label-rtl-demo.svelte";
</script>

## Installation

<UiSdkInstall name="label" />

## Usage

<ComponentPreview name="ui-sdk-label-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Label in Field

<ComponentPreview name="ui-sdk-field-demo" component={FieldExample}>

<div></div>

</ComponentPreview>

## RTL

<ComponentPreview name="ui-sdk-label-rtl-demo" component={LabelRtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Set `for` to the ID of the control the label describes. Include identifying text that still makes sense when read on its own.
