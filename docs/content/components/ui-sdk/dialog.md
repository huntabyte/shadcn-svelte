---
title: Dialog
description: A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/dialog
  api: https://ui-sdk.dev/docs/svelte/components/dialog#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/dialog-demo.svelte";
</script>

## Installation

<UiSdkInstall name="dialog" />

## Usage

<ComponentPreview name="ui-sdk-dialog-demo" component={Demo}>

<div></div>

</ComponentPreview>

Put a title and description inside the content. `Dialog.Close` dismisses the dialog and the SDK returns focus to the trigger.
