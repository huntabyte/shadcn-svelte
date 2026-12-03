---
title: Button
description: Displays a button or a component that looks like a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/button
  api: https://ui-sdk.dev/docs/svelte/components/button#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/button-demo.svelte";
</script>

## Installation

<UiSdkInstall name="button" />

## Usage

<ComponentPreview name="ui-sdk-button-demo" component={Demo}>

<div></div>

</ComponentPreview>

Set `aria-label` on icon-only buttons. Use a `render` snippet when the button needs to render as a different element.
