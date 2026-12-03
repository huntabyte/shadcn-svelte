---
title: Resizable
description: Accessible resizable panel groups and layouts with keyboard support.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/resizable
  api: https://ui-sdk.dev/docs/svelte/components/resizable#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/resizable-demo.svelte";
</script>

## Installation

<UiSdkInstall name="resizable" />

## Usage

<ComponentPreview name="ui-sdk-resizable-demo" component={Demo}>

<div></div>

</ComponentPreview>

Place a handle between adjacent panes. Use `defaultSize` to set an initial pane size.

Set `defaultSize` on each panel as a percentage. Use `orientation="vertical"` on the group to stack panels, or bind `layout` to control their sizes.
