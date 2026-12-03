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
</script>

## Installation

<UiSdkInstall name="checkbox" />

## Usage

<ComponentPreview name="ui-sdk-checkbox-demo" component={Demo}>

<div></div>

</ComponentPreview>

Associate a visible label with the checkbox using `id` and `for`. Use `bind:checked` when the value is managed by your component.
