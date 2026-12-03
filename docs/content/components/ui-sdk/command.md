---
title: Command
description: Command menu for search and quick actions.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/command
  api: https://ui-sdk.dev/docs/svelte/components/command#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/command-demo.svelte";
</script>

## Installation

<UiSdkInstall name="command" />

## Usage

<ComponentPreview name="ui-sdk-command-demo" component={Demo}>

<div></div>

</ComponentPreview>

Give each item a unique value. Use `Command.Empty` to describe an empty search and `Command.Dialog` for a modal command palette.
