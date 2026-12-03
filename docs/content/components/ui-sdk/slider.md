---
title: Slider
description: An input where the user selects a value from within a given range.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/slider
  api: https://ui-sdk.dev/docs/svelte/components/slider#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/slider-demo.svelte";
</script>

## Installation

<UiSdkInstall name="slider" />

## Usage

<ComponentPreview name="ui-sdk-slider-demo" component={Demo}>

<div></div>

</ComponentPreview>

Provide an accessible name and set the limits with `min` and `max`. Pass an array for multiple thumbs.
