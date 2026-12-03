---
title: Tooltip
description: A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/tooltip
  api: https://ui-sdk.dev/docs/svelte/components/tooltip#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/tooltip-demo.svelte";
</script>

## Installation

<UiSdkInstall name="tooltip" />

## Usage

<ComponentPreview name="ui-sdk-tooltip-demo" component={Demo}>

<div></div>

</ComponentPreview>

Give the trigger its own accessible name. Use the tooltip to provide short supplementary information.
