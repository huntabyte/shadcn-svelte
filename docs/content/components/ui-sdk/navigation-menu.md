---
title: Navigation Menu
description: A collection of links for navigating websites.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/navigation-menu
  api: https://ui-sdk.dev/docs/svelte/components/navigation-menu#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/navigation-menu-demo.svelte";
</script>

## Installation

<UiSdkInstall name="navigation-menu" />

## Usage

<ComponentPreview name="ui-sdk-navigation-menu-demo" component={Demo}>

<div></div>

</ComponentPreview>

Give each menu item a unique value. `NavigationMenu.Root` includes the shared viewport by default.
