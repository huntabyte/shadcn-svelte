---
title: Command
description: Command menu for search and quick actions.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/command
  api: https://ui-sdk.dev/docs/svelte/components/command#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/command-demo.svelte";
	import CommandBasicExample from "$lib/registry/bases/ui-sdk/examples/command-basic-demo.svelte";
	import CommandShortcutsExample from "$lib/registry/bases/ui-sdk/examples/command-shortcuts-demo.svelte";
	import CommandGroupsExample from "$lib/registry/bases/ui-sdk/examples/command-groups-demo.svelte";
	import CommandScrollableExample from "$lib/registry/bases/ui-sdk/examples/command-scrollable-demo.svelte";
	import CommandRtlExample from "$lib/registry/bases/ui-sdk/examples/command-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-command-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="command" />

## Usage

Give each item a unique value. Use `Command.Empty` to describe an empty search and `Command.Dialog` for a modal command palette.

## About

Command uses UI SDK to filter actions and move through the results with the keyboard. Open it in a dialog for a global palette.

## Composition

Place an input and a list inside the root, with grouped or ungrouped items and an empty state.

## Basic

<ComponentPreview name="ui-sdk-command-basic-demo" component={CommandBasicExample}>

<div></div>

</ComponentPreview>

## Shortcuts

<ComponentPreview name="ui-sdk-command-shortcuts-demo" component={CommandShortcutsExample}>

<div></div>

</ComponentPreview>

## Groups

<ComponentPreview name="ui-sdk-command-groups-demo" component={CommandGroupsExample}>

<div></div>

</ComponentPreview>

## Scrollable

<ComponentPreview name="ui-sdk-command-scrollable-demo" component={CommandScrollableExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-command-rtl-demo" direction="rtl" component={CommandRtlExample} align="start" previewClassName="h-[24.5rem]">

<div></div>

</ComponentPreview>

## API Reference

Set a stable `value` for each command, and pass `onSelect` to run an action. Use `Command.Dialog` to present the same content in a modal.
