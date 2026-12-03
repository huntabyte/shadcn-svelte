---
title: Menubar
description: A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/menubar
  api: https://ui-sdk.dev/docs/svelte/components/menubar#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/menubar-demo.svelte";
	import MenubarCheckbox from "$lib/registry/bases/ui-sdk/examples/menubar-checkbox.svelte";
	import MenubarRadio from "$lib/registry/bases/ui-sdk/examples/menubar-radio.svelte";
	import MenubarSubmenu from "$lib/registry/bases/ui-sdk/examples/menubar-submenu.svelte";
	import MenubarIcons from "$lib/registry/bases/ui-sdk/examples/menubar-icons.svelte";
	import MenubarRtl from "$lib/registry/bases/ui-sdk/examples/menubar-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-menubar-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="menubar" />

## Usage

Wrap each menu’s trigger and content in `Menubar.Menu`. Use unique values for the actions in each menu.

## Composition

Put each `Menubar.Menu` inside `Menubar.Root`. A menu contains a trigger and popup. Put items and separators inside the popup. Tab enters the bar. Left and Right switch menus, and Up and Down move within the open menu.

## Checkbox

Use `Menubar.CheckboxItem` for independent preferences. Bind `checked` when the setting is stored outside the menu.

<ComponentPreview name="ui-sdk-menubar-checkbox" component={MenubarCheckbox}>

<div></div>

</ComponentPreview>

## Radio

Group mutually exclusive settings with `Menubar.RadioGroup` and `Menubar.RadioItem`. Give the items unique values and use `bind:value` to read or update the current selection.

<ComponentPreview name="ui-sdk-menubar-radio" component={MenubarRadio}>

<div></div>

</ComponentPreview>

## Submenu

Put `Menubar.SubTrigger` and `Menubar.SubContent` inside `Menubar.Sub`. The opening arrow follows the writing direction.

<ComponentPreview name="ui-sdk-menubar-submenu" component={MenubarSubmenu}>

<div></div>

</ComponentPreview>

## With Icons

Place an icon before the item label. Keep a text label so keyboard search and assistive technology can identify the action.

<ComponentPreview name="ui-sdk-menubar-icons" component={MenubarIcons}>

<div></div>

</ComponentPreview>

## RTL

Wrap the example in an element with `dir="rtl"` when its surrounding content reads right to left.

<ComponentPreview name="ui-sdk-menubar-rtl" component={MenubarRtl}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/menubar#api-reference) lists the primitive options, callbacks, and state available to these components.
