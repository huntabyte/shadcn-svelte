---
title: Menubar
description: A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/menubar
  api: https://ui-sdk.dev/docs/svelte/components/menubar#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/menubar-demo.svelte";
</script>

## Installation

<UiSdkInstall name="menubar" />

## Usage

<ComponentPreview name="ui-sdk-menubar-demo" component={Demo}>

<div></div>

</ComponentPreview>

Wrap each menu’s trigger and content in `Menubar.Menu`. Use unique values for the actions in each menu.
