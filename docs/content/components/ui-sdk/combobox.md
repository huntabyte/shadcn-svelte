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
</script>

## Installation

<UiSdkInstall name="combobox" />

## Usage

<ComponentPreview name="ui-sdk-combobox-demo" component={Demo}>

<div></div>

</ComponentPreview>

Pass your options to `Combobox.Root` and use `Combobox.Items` inside the list to render filtered items. Keep the input visibly labeled or provide an accessible name.
