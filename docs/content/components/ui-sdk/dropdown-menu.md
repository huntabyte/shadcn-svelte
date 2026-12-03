---
title: Dropdown Menu
description: Displays a menu to the user — such as a set of actions or functions — triggered by a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/menu
  api: https://ui-sdk.dev/docs/svelte/components/menu#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-demo.svelte";
</script>

## Installation

<UiSdkInstall name="dropdown-menu" />

## Usage

<ComponentPreview name="ui-sdk-dropdown-menu-demo" component={Demo}>

<div></div>

</ComponentPreview>

Give each item a unique value. Use a render snippet in the trigger if you want it to use the installed Button styles.
