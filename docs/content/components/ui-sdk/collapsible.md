---
title: Collapsible
description: An interactive component which expands/collapses a panel.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/collapsible
  api: https://ui-sdk.dev/docs/svelte/components/collapsible#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/collapsible-demo.svelte";
</script>

## Installation

<UiSdkInstall name="collapsible" />

## Usage

<ComponentPreview name="ui-sdk-collapsible-demo" component={Demo}>

<div></div>

</ComponentPreview>

Put the disclosure control in `Collapsible.Trigger`. Bind `open` to control the panel, or leave it unbound for local state.
