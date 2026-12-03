---
title: Popover
description: Displays rich content in a portal, triggered by a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/popover
  api: https://ui-sdk.dev/docs/svelte/components/popover#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/popover-demo.svelte";
</script>

## Installation

<UiSdkInstall name="popover" />

## Usage

<ComponentPreview name="ui-sdk-popover-demo" component={Demo}>

<div></div>

</ComponentPreview>

Place the trigger and panel in the same popover root. Use `side` and `align` on the content to set its preferred placement.
