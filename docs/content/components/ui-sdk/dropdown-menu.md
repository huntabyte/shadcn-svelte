---
title: Dropdown Menu
description: Displays a menu to the user — such as a set of actions or functions — triggered by a button.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/menu
  api: https://ui-sdk.dev/docs/svelte/components/menu#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-demo.svelte";
	import DropdownMenuBasicExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-basic-demo.svelte";
	import DropdownMenuSubmenuExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-submenu-demo.svelte";
	import DropdownMenuShortcutsExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-shortcuts-demo.svelte";
	import DropdownMenuIconsExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-icons-demo.svelte";
	import DropdownMenuCheckboxesExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-checkboxes-demo.svelte";
	import DropdownMenuCheckboxesIconsExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-checkboxes-icons-demo.svelte";
	import DropdownMenuRadioGroupExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-radio-group-demo.svelte";
	import DropdownMenuRadioIconsExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-radio-icons-demo.svelte";
	import DropdownMenuDestructiveExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-destructive-demo.svelte";
	import DropdownMenuAvatarExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-avatar-demo.svelte";
	import DropdownMenuComplexExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-complex-demo.svelte";
	import DropdownMenuRtlExample from "$lib/registry/bases/ui-sdk/examples/dropdown-menu-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-dropdown-menu-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="dropdown-menu" />

## Usage

Give each item a unique value. Use a render snippet in the trigger if you want it to use the installed Button styles.

## Composition

Place the trigger and content inside the root. Compose items, groups, separators, and nested submenus in the content.

## Basic

<ComponentPreview name="ui-sdk-dropdown-menu-basic-demo" component={DropdownMenuBasicExample}>

<div></div>

</ComponentPreview>

## Submenu

<ComponentPreview name="ui-sdk-dropdown-menu-submenu-demo" component={DropdownMenuSubmenuExample}>

<div></div>

</ComponentPreview>

## Shortcuts

<ComponentPreview name="ui-sdk-dropdown-menu-shortcuts-demo" component={DropdownMenuShortcutsExample}>

<div></div>

</ComponentPreview>

## Icons

<ComponentPreview name="ui-sdk-dropdown-menu-icons-demo" component={DropdownMenuIconsExample}>

<div></div>

</ComponentPreview>

## Checkboxes

<ComponentPreview name="ui-sdk-dropdown-menu-checkboxes-demo" component={DropdownMenuCheckboxesExample}>

<div></div>

</ComponentPreview>

## Checkboxes Icons

<ComponentPreview name="ui-sdk-dropdown-menu-checkboxes-icons-demo" component={DropdownMenuCheckboxesIconsExample}>

<div></div>

</ComponentPreview>

## Radio Group

<ComponentPreview name="ui-sdk-dropdown-menu-radio-group-demo" component={DropdownMenuRadioGroupExample}>

<div></div>

</ComponentPreview>

## Radio Icons

<ComponentPreview name="ui-sdk-dropdown-menu-radio-icons-demo" component={DropdownMenuRadioIconsExample}>

<div></div>

</ComponentPreview>

## Destructive

<ComponentPreview name="ui-sdk-dropdown-menu-destructive-demo" component={DropdownMenuDestructiveExample}>

<div></div>

</ComponentPreview>

## Avatar

<ComponentPreview name="ui-sdk-dropdown-menu-avatar-demo" component={DropdownMenuAvatarExample}>

<div></div>

</ComponentPreview>

## Complex

<ComponentPreview name="ui-sdk-dropdown-menu-complex-demo" component={DropdownMenuComplexExample}>

<div></div>

</ComponentPreview>

## RTL

Keep the popup in the same direction as its trigger. Set the destination container’s direction when you mount popup content elsewhere. [Right-to-left layouts](/docs/rtl)

<ComponentPreview name="ui-sdk-dropdown-menu-rtl-demo" direction="rtl" component={DropdownMenuRtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Use `value` for actions and `bind:checked` or a radio group binding for selection controls. The trigger supports a `render` snippet when you need custom markup.
