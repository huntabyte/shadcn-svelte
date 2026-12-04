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

<ComponentPreview name="ui-sdk-command-demo" component={Demo} align="start" previewClassName="h-[24.5rem]">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="command" />

## Usage

Give each item a unique value. Place `Command.Empty` before the list to announce an empty search. For a modal command palette, put `Command.Root` inside `Command.Dialog`.

```svelte
<script lang="ts">
  import * as Command from "$lib/components/ui/command/index.js";
</script>

<Command.Root class="max-w-sm rounded-lg border">
  <Command.Input
    aria-label="Search commands"
    placeholder="Type a command or search..."
  />
  <Command.Empty>No results found.</Command.Empty>
  <Command.List>
    <Command.Group heading="Suggestions">
      <Command.Item value="calendar">Calendar</Command.Item>
      <Command.Item value="emoji">Search Emoji</Command.Item>
    </Command.Group>
  </Command.List>
</Command.Root>
```

## About

Command uses UI SDK to filter actions and move through the results with the keyboard. Open it in a dialog for a global palette.

## Composition

Place an input and a list inside the root, with grouped or ungrouped items and an empty state.

```text
Command.Root
├── Command.Input
├── Command.Empty
└── Command.List
    ├── Command.Group
    │   └── Command.Item
    ├── Command.Separator
    └── Command.Group
        └── Command.Item
```

## Basic

<ComponentPreview name="ui-sdk-command-basic-demo" component={CommandBasicExample}>

<div></div>

</ComponentPreview>

## Shortcuts

Set `shortcut` on the item to run its action while the palette is open. An empty `Command.Shortcut` displays that binding for the current platform.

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
