---
title: Select
description: Displays a list of options for the user to pick from—triggered by a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/select
  api: https://ui-sdk.dev/docs/svelte/components/select#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/select-demo.svelte";
</script>

## Installation

<UiSdkInstall name="select" />

## Usage

<ComponentPreview name="ui-sdk-select-demo" component={Demo}>

<div></div>

</ComponentPreview>

Declare the available options in `items` so the SDK can display the selected label. Keep the visible list within `Select.Content`.
