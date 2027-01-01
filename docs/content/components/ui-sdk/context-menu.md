---
title: Context Menu
description: Displays a menu of actions triggered by a right click.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/menu
  api: https://ui-sdk.dev/docs/svelte/components/menu#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/context-menu-demo.svelte";
	import ContextMenuBasicExample from "$lib/registry/bases/ui-sdk/examples/context-menu-basic-demo.svelte";
	import ContextMenuSubmenuExample from "$lib/registry/bases/ui-sdk/examples/context-menu-submenu-demo.svelte";
	import ContextMenuShortcutsExample from "$lib/registry/bases/ui-sdk/examples/context-menu-shortcuts-demo.svelte";
	import ContextMenuGroupsExample from "$lib/registry/bases/ui-sdk/examples/context-menu-groups-demo.svelte";
	import ContextMenuIconsExample from "$lib/registry/bases/ui-sdk/examples/context-menu-icons-demo.svelte";
	import ContextMenuCheckboxesExample from "$lib/registry/bases/ui-sdk/examples/context-menu-checkboxes-demo.svelte";
	import ContextMenuRadioExample from "$lib/registry/bases/ui-sdk/examples/context-menu-radio-demo.svelte";
	import ContextMenuDestructiveExample from "$lib/registry/bases/ui-sdk/examples/context-menu-destructive-demo.svelte";
	import ContextMenuSidesExample from "$lib/registry/bases/ui-sdk/examples/context-menu-sides-demo.svelte";
	import ContextMenuRtlExample from "$lib/registry/bases/ui-sdk/examples/context-menu-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-context-menu-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="context-menu" />

## Usage

Use `ContextMenu.Trigger` for the area that owns the actions. Users can open the menu by right-clicking, touching and holding, or using Shift+F10 with the trigger focused.

```svelte
<script lang="ts">
  import * as ContextMenu from "$lib/components/ui/context-menu/index.js";
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger role="group" tabindex={0} aria-label="File actions">
    Right-click or press Shift+F10
  </ContextMenu.Trigger>
  <ContextMenu.Content aria-label="File actions">
    <ContextMenu.Item value="copy">Copy</ContextMenu.Item>
    <ContextMenu.Item value="rename">Rename</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

## Composition

Put the menu trigger beside its content within the root. When the trigger wraps an otherwise unfocusable area, add `tabindex={0}` so keyboard users can focus it and open the menu with Shift+F10 or their keyboard’s Context Menu key. Give the menu an accessible name. Give each actionable item a stable value. Use a submenu root, trigger, and content for nested actions.

## Basic

<ComponentPreview name="ui-sdk-context-menu-basic-demo" component={ContextMenuBasicExample}>

<div></div>

</ComponentPreview>

## Submenu

<ComponentPreview name="ui-sdk-context-menu-submenu-demo" component={ContextMenuSubmenuExample}>

<div></div>

</ComponentPreview>

## Shortcuts

<ComponentPreview name="ui-sdk-context-menu-shortcuts-demo" component={ContextMenuShortcutsExample}>

<div></div>

</ComponentPreview>

## Groups

<ComponentPreview name="ui-sdk-context-menu-groups-demo" component={ContextMenuGroupsExample}>

<div></div>

</ComponentPreview>

## Icons

<ComponentPreview name="ui-sdk-context-menu-icons-demo" component={ContextMenuIconsExample}>

<div></div>

</ComponentPreview>

## Checkboxes

<ComponentPreview name="ui-sdk-context-menu-checkboxes-demo" component={ContextMenuCheckboxesExample}>

<div></div>

</ComponentPreview>

## Radio

<ComponentPreview name="ui-sdk-context-menu-radio-demo" component={ContextMenuRadioExample}>

<div></div>

</ComponentPreview>

## Destructive

<ComponentPreview name="ui-sdk-context-menu-destructive-demo" component={ContextMenuDestructiveExample}>

<div></div>

</ComponentPreview>

## Sides

<ComponentPreview name="ui-sdk-context-menu-sides-demo" component={ContextMenuSidesExample}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-context-menu-rtl-demo" direction="rtl" component={ContextMenuRtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Use the UI SDK Menu reference for focus, selection, and dismissal. Set `disabled` to exclude an action from selection.
