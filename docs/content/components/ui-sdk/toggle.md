---
title: Toggle
description: A two-state button that can be either on or off.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/toggle
  api: https://ui-sdk.dev/docs/svelte/components/toggle#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/toggle-demo.svelte";
</script>

## Installation

<UiSdkInstall name="toggle" />

## Usage

<ComponentPreview name="ui-sdk-toggle-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use `bind:pressed` to control the toggle. Use a stable accessible name so screen readers can announce the pressed state.
