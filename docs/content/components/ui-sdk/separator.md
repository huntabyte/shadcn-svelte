---
title: Separator
description: Visually or semantically separates content.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/separator
  api: https://ui-sdk.dev/docs/svelte/components/separator#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/separator-demo.svelte";
	import SeparatorVertical from "$lib/registry/bases/ui-sdk/examples/separator-vertical.svelte";
	import SeparatorMenu from "$lib/registry/bases/ui-sdk/examples/separator-menu.svelte";
	import SeparatorList from "$lib/registry/bases/ui-sdk/examples/separator-list.svelte";
	import SeparatorRtl from "$lib/registry/bases/ui-sdk/examples/separator-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-separator-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="separator" />

## Usage

## Vertical

Set `orientation="vertical"` inside a horizontal layout. Give the surrounding layout a height so the separator can extend along it.

<ComponentPreview name="ui-sdk-separator-vertical" component={SeparatorVertical}>

<div></div>

</ComponentPreview>

## Menu

A vertical separator can divide sets of related controls in a horizontal toolbar or menu.

<ComponentPreview name="ui-sdk-separator-menu" component={SeparatorMenu}>

<div></div>

</ComponentPreview>

## List

Place a horizontal separator between rows to visually distinguish them.

<ComponentPreview name="ui-sdk-separator-list" component={SeparatorList}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-separator-rtl" component={SeparatorRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/separator#api-reference) lists the primitive options, callbacks, and state available to these components.
