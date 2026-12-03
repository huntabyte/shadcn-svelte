---
title: Drawer
description: A drawer component for Svelte.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/drawer
  api: https://ui-sdk.dev/docs/svelte/components/drawer#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/drawer-demo.svelte";
</script>

## Installation

<UiSdkInstall name="drawer" />

## Usage

<ComponentPreview name="ui-sdk-drawer-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use `Drawer.Trigger` and `Drawer.Close` to control the drawer. Use the content’s title and description to name the surface.
