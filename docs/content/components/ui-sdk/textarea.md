---
title: Textarea
description: Displays a form textarea or a component that looks like a textarea.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/textarea
  api: https://ui-sdk.dev/docs/svelte/components/textarea#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/textarea-demo.svelte";
	import TextareaField from "$lib/registry/bases/ui-sdk/examples/textarea-field.svelte";
	import TextareaDisabled from "$lib/registry/bases/ui-sdk/examples/textarea-disabled.svelte";
	import TextareaInvalid from "$lib/registry/bases/ui-sdk/examples/textarea-invalid.svelte";
	import TextareaButton from "$lib/registry/bases/ui-sdk/examples/textarea-button.svelte";
	import TextareaRtl from "$lib/registry/bases/ui-sdk/examples/textarea-rtl.svelte";
</script>

## Installation

<UiSdkInstall name="textarea" />

## Usage

<ComponentPreview name="ui-sdk-textarea-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Field

Use a label and optional description when putting a textarea in a form. Match the label’s `for` to the textarea’s `id`.

<ComponentPreview name="ui-sdk-textarea-field" component={TextareaField}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` to prevent editing. Use `readonly` when the text should stay focusable and available to copy.

<ComponentPreview name="ui-sdk-textarea-disabled" component={TextareaDisabled}>

<div></div>

</ComponentPreview>

## Invalid

Set `aria-invalid` to show the error state and describe the validation issue with an associated message.

<ComponentPreview name="ui-sdk-textarea-invalid" component={TextareaInvalid}>

<div></div>

</ComponentPreview>

## Button

Place a button beside a textarea to invite a related action, such as sending a message. Place both inside a form when the button submits the text.

<ComponentPreview name="ui-sdk-textarea-button" component={TextareaButton}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-textarea-rtl" component={TextareaRtl}>

<div></div>

</ComponentPreview>
