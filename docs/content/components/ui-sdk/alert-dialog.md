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
	import AlertDialogBasicExample from "$lib/registry/bases/ui-sdk/examples/alert-dialog-basic-demo.svelte";
	import AlertDialogSmallExample from "$lib/registry/bases/ui-sdk/examples/alert-dialog-small-demo.svelte";
	import AlertDialogMediaExample from "$lib/registry/bases/ui-sdk/examples/alert-dialog-media-demo.svelte";
	import AlertDialogSmallMediaExample from "$lib/registry/bases/ui-sdk/examples/alert-dialog-small-media-demo.svelte";
	import AlertDialogDestructiveExample from "$lib/registry/bases/ui-sdk/examples/alert-dialog-destructive-demo.svelte";
	import AlertDialogRtlExample from "$lib/registry/bases/ui-sdk/examples/alert-dialog-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-alert-dialog-demo" component={Demo} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="alert-dialog" />

## Usage

Use Alert Dialog when the user must make a deliberate choice. Provide a visible title, a description of the consequence, and separate cancel and action controls.

## Composition

Place the trigger in the root and put the title, description, cancel, and action inside the content. Reserve the action for the operation the user is confirming.

## Basic

<ComponentPreview name="ui-sdk-alert-dialog-basic-demo" component={AlertDialogBasicExample} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## Small

<ComponentPreview name="ui-sdk-alert-dialog-small-demo" component={AlertDialogSmallExample} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## Media

<ComponentPreview name="ui-sdk-alert-dialog-media-demo" component={AlertDialogMediaExample} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## Small with Media

<ComponentPreview name="ui-sdk-alert-dialog-small-media-demo" component={AlertDialogSmallMediaExample} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## Destructive

<ComponentPreview name="ui-sdk-alert-dialog-destructive-demo" component={AlertDialogDestructiveExample} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-alert-dialog-rtl-demo" direction="rtl" component={AlertDialogRtlExample} previewClassName="h-56 min-h-0">

<div></div>

</ComponentPreview>

## API Reference

Set `size="sm"` on `AlertDialog.Content` for a compact prompt. The content can also include `AlertDialog.Media` for an illustrative icon.

### size

Set `size="sm"` on the content for a compact prompt. Omit it for the default size.
