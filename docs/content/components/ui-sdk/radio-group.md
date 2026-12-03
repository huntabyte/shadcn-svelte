---
title: Radio Group
description: A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/radio
  api: https://ui-sdk.dev/docs/svelte/components/radio#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/radio-group-demo.svelte";
</script>

## Installation

<UiSdkInstall name="radio-group" />

## Usage

<ComponentPreview name="ui-sdk-radio-group-demo" component={Demo}>

<div></div>

</ComponentPreview>

Set `defaultValue` for an initial selection, or bind `value` to control the group.
