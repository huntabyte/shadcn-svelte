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
	import ResizableVertical from "$lib/registry/bases/ui-sdk/examples/resizable-vertical.svelte";
	import ResizableHandle from "$lib/registry/bases/ui-sdk/examples/resizable-handle.svelte";
	import ResizableRtl from "$lib/registry/bases/ui-sdk/examples/resizable-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-resizable-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="resizable" />

## Usage

Place a handle between adjacent panes. Use `defaultSize` to set an initial pane size.

Set `defaultSize` on each panel as a percentage. Use `orientation="vertical"` on the group to stack panels, or bind `layout` to control their sizes.

## About

Resizable uses the UI SDK splitter behavior, including pointer dragging and keyboard resizing. Focus a handle and press an arrow key to resize the adjacent panes.

## Composition

Put `Resizable.Pane` and `Resizable.Handle` in a `Resizable.PaneGroup`. Give each pane a stable ID. Add a handle between every adjacent pair of panes. Bind the group’s `layout` to persist sizes.

## Vertical

Set `orientation="vertical"` to stack the panes and resize them with Up and Down. Give the group a set height so there is space to resize.

<ComponentPreview name="ui-sdk-resizable-vertical" component={ResizableVertical}>

<div></div>

</ComponentPreview>

## Handle

Set `withHandle` to render a visible grip on a handle. Pointer and keyboard resizing work with either presentation.

<ComponentPreview name="ui-sdk-resizable-handle" component={ResizableHandle}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir="rtl"` on an ancestor for horizontal layouts, so the first pane starts on the right. Vertical layouts keep their top-to-bottom order.

<ComponentPreview name="ui-sdk-resizable-rtl" direction="rtl" component={ResizableRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/resizable#api-reference) lists the primitive options, callbacks, and state available to these components.
