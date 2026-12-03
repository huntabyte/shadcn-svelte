---
title: Tabs
description: A set of layered sections of content—known as tab panels—that are displayed one at a time.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/tabs
  api: https://ui-sdk.dev/docs/svelte/components/tabs#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/tabs-demo.svelte";
</script>

## Installation

<UiSdkInstall name="tabs" />

## Usage

<ComponentPreview name="ui-sdk-tabs-demo" component={Demo}>

<div></div>

</ComponentPreview>

Pair each trigger and content panel with the same value. Pass `defaultValue` to select the initial panel.
