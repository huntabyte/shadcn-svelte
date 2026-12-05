---
title: Navigation Menu
description: A collection of links for navigating websites.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/navigation-menu
  api: https://ui-sdk.dev/docs/svelte/components/navigation-menu#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/navigation-menu-demo.svelte";
	import NavigationMenuLinks from "$lib/registry/bases/ui-sdk/examples/navigation-menu-links.svelte";
	import NavigationMenuRtl from "$lib/registry/bases/ui-sdk/examples/navigation-menu-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-navigation-menu-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="navigation-menu" />

## Usage

Give each menu item a unique value. `NavigationMenu.Root` includes the shared viewport by default.

## Composition

Use `NavigationMenu.Root` and `NavigationMenu.List` to group items. An item can contain a link or a trigger with content. The root renders the shared viewport unless `viewport={false}` is set.

## Link Component

Pass `href` to `NavigationMenu.Link`. If your router supplies its own anchor component, use a `render` snippet and spread the provided props on the element to retain keyboard and close behavior.

<ComponentPreview name="ui-sdk-navigation-menu-links" component={NavigationMenuLinks}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir="rtl"` on the enclosing element so the menu’s layout and keyboard navigation follow the writing direction.

<ComponentPreview name="ui-sdk-navigation-menu-rtl" direction="rtl" component={NavigationMenuRtl} previewClassName="h-96">

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/navigation-menu#api-reference) lists the primitive options, callbacks, and state available to these components.
