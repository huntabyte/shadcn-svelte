---
title: Switch
description: A control that allows the user to toggle between checked and not checked.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/switch
  api: https://ui-sdk.dev/docs/svelte/components/switch#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/switch-demo.svelte";
</script>

## Installation

<UiSdkInstall name="switch" />

## Usage

<ComponentPreview name="ui-sdk-switch-demo" component={Demo}>

<div></div>

</ComponentPreview>

Associate a visible label with the switch. Bind `checked` to read the current on or off value.
