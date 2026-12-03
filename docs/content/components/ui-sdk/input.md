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
</script>

## Installation

<UiSdkInstall name="input" />

## Usage

<ComponentPreview name="ui-sdk-input-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use a visible label or another accessible name for each input. Bind `value` to read and update the value.
