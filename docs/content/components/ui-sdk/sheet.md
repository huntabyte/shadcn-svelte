---
title: Sheet
description: Extends the Dialog component to display content that complements the main content of the screen.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/dialog
  api: https://ui-sdk.dev/docs/svelte/components/dialog#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/sheet-demo.svelte";
	import SheetSide from "$lib/registry/bases/ui-sdk/examples/sheet-side.svelte";
	import SheetNoCloseButton from "$lib/registry/bases/ui-sdk/examples/sheet-no-close-button.svelte";
	import SheetRtl from "$lib/registry/bases/ui-sdk/examples/sheet-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-sheet-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="sheet" />

## Usage

Use `side` on the content to choose the edge. Name the sheet with `Sheet.Title` and describe it with `Sheet.Description`.

## Composition

Place a trigger and content inside `Sheet.Root`. Use `Header`, `Title`, `Description`, and `Footer` to structure the panel, and `Sheet.Close` to supply a dismiss action.

## Side

Set `side` on `Sheet.Content` to `top`, `right`, `bottom`, or `left`. Use the same API for the overlay and dismissal regardless of where the panel opens.

<ComponentPreview name="ui-sdk-sheet-side" component={SheetSide}>

<div></div>

</ComponentPreview>

## No Close Button

Set `showCloseButton={false}` on the content to omit the built-in icon button. Keep an explicit close control when the panel has no other clear exit.

<ComponentPreview name="ui-sdk-sheet-no-close-button" component={SheetNoCloseButton}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

The `side` prop uses physical edges. This example opens the sheet from the left.

<ComponentPreview name="ui-sdk-sheet-rtl" direction="rtl" component={SheetRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/sheet#api-reference) lists the primitive options, callbacks, and state available to these components.
