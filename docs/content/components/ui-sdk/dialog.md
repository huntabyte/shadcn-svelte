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
	import DialogCloseButtonExample from "$lib/registry/bases/ui-sdk/examples/dialog-close-button-demo.svelte";
	import DialogNoCloseButtonExample from "$lib/registry/bases/ui-sdk/examples/dialog-no-close-button-demo.svelte";
	import DialogStickyFooterExample from "$lib/registry/bases/ui-sdk/examples/dialog-sticky-footer-demo.svelte";
	import DialogScrollableContentExample from "$lib/registry/bases/ui-sdk/examples/dialog-scrollable-content-demo.svelte";
	import DialogRtlExample from "$lib/registry/bases/ui-sdk/examples/dialog-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-dialog-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="dialog" />

## Usage

Put a title and description inside the content. `Dialog.Close` dismisses the dialog and the SDK returns focus to the trigger.

## Composition

Place the trigger in the root. Provide a title and description in the content and put the actions in the footer.

## Custom Close Button

<ComponentPreview name="ui-sdk-dialog-close-button-demo" component={DialogCloseButtonExample}>

<div></div>

</ComponentPreview>

## No Close Button

<ComponentPreview name="ui-sdk-dialog-no-close-button-demo" component={DialogNoCloseButtonExample}>

<div></div>

</ComponentPreview>

## Sticky Footer

<ComponentPreview name="ui-sdk-dialog-sticky-footer-demo" component={DialogStickyFooterExample}>

<div></div>

</ComponentPreview>

## Scrollable Content

<ComponentPreview name="ui-sdk-dialog-scrollable-content-demo" component={DialogScrollableContentExample}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-dialog-rtl-demo" direction="rtl" component={DialogRtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Use `bind:open` to control visibility and `showCloseButton` on content to toggle the default close control. Keep an accessible way to dismiss the dialog.
