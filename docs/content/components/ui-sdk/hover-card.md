---
title: Hover Card
description: For sighted users to preview content available behind a link.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/hover-card
  api: https://ui-sdk.dev/docs/svelte/components/hover-card#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/hover-card-demo.svelte";
	import HoverCardExample from "$lib/registry/bases/ui-sdk/examples/hover-card-demo.svelte";
	import HoverCardSidesExample from "$lib/registry/bases/ui-sdk/examples/hover-card-sides-demo.svelte";
	import HoverCardRtlExample from "$lib/registry/bases/ui-sdk/examples/hover-card-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-hover-card-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="hover-card" />

## Usage

Put supplemental information inside the card and keep the primary information in the trigger itself.

## Composition

Place a link trigger and content in the same root. Keep required content available on the destination page.

## Trigger Delays

Use `delay` for opening and `closeDelay` for closing. Hover Card opens on keyboard focus as well as on pointer hover.

## Positioning

Set `side`, `align`, and the offsets on the content to tune placement.

## Basic

<ComponentPreview name="ui-sdk-hover-card-demo" component={HoverCardExample}>

<div></div>

</ComponentPreview>

## Sides

<ComponentPreview name="ui-sdk-hover-card-sides-demo" component={HoverCardSidesExample}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-hover-card-rtl-demo" direction="rtl" component={HoverCardRtlExample} previewClassName="h-80">

<div></div>

</ComponentPreview>

## API Reference

See UI SDK Hover Card for timing, portal placement, and controlled open state.
