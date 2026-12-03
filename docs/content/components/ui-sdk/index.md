---
title: UI SDK Installation
description: Install and use shadcn-svelte components built on UI SDK.
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
</script>

UI SDK is an alternative base for shadcn-svelte components. Choose it when you want [UI SDK’s Svelte primitives](https://ui-sdk.dev/docs/svelte) to handle behavior such as keyboard navigation, focus, and ARIA state. You own the installed Svelte components and can customize their Tailwind classes.

## Installation

Start with a Svelte 5.33 or later project with Tailwind CSS v4 and a [shadcn-svelte configuration](/docs/installation). Use the registry URL in each component’s installation command to select UI SDK. This example installs the Nova variant of Button. Use the style segment from your project’s configuration when you want a different variant, such as `lyra` or `vega`.

<UiSdkInstall name="button" />

The CLI installs the component's dependencies, including `@ui-sdk/svelte` and `@ui-sdk/core` when required. Import the installed component from your configured UI alias, typically `$lib/components/ui`.

The install targets are the same across bases. If you already installed a component from Bits UI, add its UI SDK version only when you're ready to update any usage that depends on the Bits UI API.

## Composition

The component pages show how to compose the installed wrappers. When a UI SDK part exposes a `render` snippet, spread its `props` onto the element or component that will act as that part. This applies the required event handlers, ARIA attributes, and element bindings.

Browse the [components index](/docs/components). On an individual component page, choose UI SDK to see its examples and installation instructions.
