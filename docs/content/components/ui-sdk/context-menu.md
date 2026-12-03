---
title: Context Menu
description: Displays a menu of actions triggered by a right click.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/menu
  api: https://ui-sdk.dev/docs/svelte/components/menu#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/context-menu-demo.svelte";
</script>

## Installation

<UiSdkInstall name="context-menu" />

## Usage

<ComponentPreview name="ui-sdk-context-menu-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use `ContextMenu.Trigger` around the area that owns the actions. Give menu items unique values.
