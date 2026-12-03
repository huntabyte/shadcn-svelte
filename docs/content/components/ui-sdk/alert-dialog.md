---
title: Alert Dialog
description: A modal dialog that interrupts the user with important content and expects a response.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/alert-dialog
  api: https://ui-sdk.dev/docs/svelte/components/alert-dialog#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/alert-dialog-demo.svelte";
</script>

## Installation

<UiSdkInstall name="alert-dialog" />

## Usage

<ComponentPreview name="ui-sdk-alert-dialog-demo" component={Demo}>

<div></div>

</ComponentPreview>

Use Alert Dialog when the user must make a deliberate choice. Provide a visible title, a description of the consequence, and separate cancel and action controls.
