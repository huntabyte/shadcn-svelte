---
title: Drawer
description: A drawer component for Svelte.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/drawer
  api: https://ui-sdk.dev/docs/svelte/components/drawer#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/drawer-demo.svelte";
	import DrawerSidesExample from "$lib/registry/bases/ui-sdk/examples/drawer-sides-demo.svelte";
	import DrawerNestedExample from "$lib/registry/bases/ui-sdk/examples/drawer-nested-demo.svelte";
	import DrawerNonModalExample from "$lib/registry/bases/ui-sdk/examples/drawer-non-modal-demo.svelte";
	import DrawerSnapPointsExample from "$lib/registry/bases/ui-sdk/examples/drawer-snap-points-demo.svelte";
	import DrawerDialogExample from "$lib/registry/bases/ui-sdk/examples/drawer-dialog-demo.svelte";
	import PreviewDrawerSwipeHandle from "$lib/registry/bases/ui-sdk/examples/drawer-swipe-handle-demo.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/drawer-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-drawer-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="drawer" />

## Usage

Use `Drawer.Trigger` and `Drawer.Close` to control the drawer. Use the content’s title and description to name the surface.

## Composition

Place the trigger alongside the content within the root. Put the title, description, and close action inside the content.

## Custom Sizes

Size the content with Tailwind width or height utilities. Match the width to left and right drawers and the height to top and bottom drawers.

## Styling

Target `data-slot` to style drawer parts and use the direction passed to the root to choose the opening edge.

## Position

<ComponentPreview name="ui-sdk-drawer-sides-demo" component={DrawerSidesExample}>

<div></div>

</ComponentPreview>

## Swipe Handle

<ComponentPreview name="ui-sdk-drawer-swipe-handle-demo" component={PreviewDrawerSwipeHandle}>

<div></div>

</ComponentPreview>

## Nested

<ComponentPreview name="ui-sdk-drawer-nested-demo" component={DrawerNestedExample}>

<div></div>

</ComponentPreview>

## Non Modal

<ComponentPreview name="ui-sdk-drawer-non-modal-demo" component={DrawerNonModalExample}>

<div></div>

</ComponentPreview>

## Snap Points

<ComponentPreview name="ui-sdk-drawer-snap-points-demo" component={DrawerSnapPointsExample}>

<div></div>

</ComponentPreview>

## Responsive

<ComponentPreview name="ui-sdk-drawer-dialog-demo" component={DrawerDialogExample}>

<div></div>

</ComponentPreview>

## Migrating from Vaul

Use the UI SDK `swipeDirection` and snap point API when moving from a Vaul drawer. Update any CSS selectors that target Vaul-specific attributes.

## RTL

Use the surrounding direction for panel content and controls. The edge supplied through `swipeDirection` is physical.

<ComponentPreview name="ui-sdk-drawer-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Use the UI SDK Drawer reference for modal state, gesture options, snapping, and close events.
