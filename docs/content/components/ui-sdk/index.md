---
title: UI SDK Installation
description: Install and use shadcn-svelte components built on UI SDK.
---

<script>
	import PMExecute from "$lib/components/pm-execute.svelte";
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
</script>

UI SDK is an alternative base for shadcn-svelte components. Choose it when you want [UI SDK’s Svelte primitives](https://ui-sdk.dev/docs/svelte) to handle behavior such as keyboard navigation, focus, and ARIA state. You own the installed Svelte components and can customize their Tailwind classes.

## Installation

Start with Svelte 5.33 or later and Tailwind CSS v4. To configure a new project with UI SDK as its default base, run `shadcn-svelte init --base ui-sdk`. To try a component in a [configured project](/docs/installation), pass `--base ui-sdk` to the add command.

<PMExecute command="shadcn-svelte@latest add button --base ui-sdk" />

The named command uses the style in your project's configuration. The direct registry command below pins the Nova variant.

<UiSdkInstall name="button" />

The CLI installs the component's dependencies, including `@ui-sdk/svelte` and `@ui-sdk/core` when required. Import the installed component from your configured UI alias, typically `$lib/components/ui`.

If your project already uses Bits UI components, follow the [migration guide](/docs/migration/ui-sdk) to replace components and update their call sites gradually.

## Composition

The component pages show how to compose the installed wrappers. When a UI SDK part exposes a `render` snippet, spread its `props` onto the element or component that will act as that part. This applies the required event handlers, ARIA attributes, and element bindings.

Browse the [components index](/docs/components). On an individual component page, choose UI SDK to see its examples and installation instructions.
