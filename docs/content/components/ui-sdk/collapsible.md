---
title: Collapsible
description: An interactive component which expands/collapses a panel.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/collapsible
  api: https://ui-sdk.dev/docs/svelte/components/collapsible#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/collapsible-demo.svelte";
	import CollapsibleBasicExample from "$lib/registry/bases/ui-sdk/examples/collapsible-basic-demo.svelte";
	import CollapsibleSettingsExample from "$lib/registry/bases/ui-sdk/examples/collapsible-settings-demo.svelte";
	import CollapsibleFileTreeExample from "$lib/registry/bases/ui-sdk/examples/collapsible-file-tree-demo.svelte";
	import CollapsibleRtlExample from "$lib/registry/bases/ui-sdk/examples/collapsible-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-collapsible-demo" component={Demo} align="start">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="collapsible" />

## Usage

Put the disclosure control in `Collapsible.Trigger`. Bind `open` to control the panel, or leave it unbound for local state.

## Composition

Use `Collapsible.Root`, `Collapsible.Trigger`, and `Collapsible.Content`. Each root owns the state of its own panel.

## Controlled State

Bind the root's `open` prop to a state variable. Set `defaultOpen` if you only need an initial open state.

## Basic

<ComponentPreview name="ui-sdk-collapsible-basic-demo" component={CollapsibleBasicExample} align="start">

<div></div>

</ComponentPreview>

## Settings Panel

<ComponentPreview name="ui-sdk-collapsible-settings-demo" component={CollapsibleSettingsExample}>

<div></div>

</ComponentPreview>

## File Tree

<ComponentPreview name="ui-sdk-collapsible-file-tree-demo" component={CollapsibleFileTreeExample} previewClassName="h-[36rem]">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-collapsible-rtl-demo" direction="rtl" component={CollapsibleRtlExample} align="start">

<div></div>

</ComponentPreview>

## API Reference

Use `open` and `onOpenChange` for controlled disclosure. The trigger accepts a `render` snippet for a custom button.
