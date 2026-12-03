---
title: Sonner
description: An opinionated toast component for Svelte.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/sonner-demo.svelte";
</script>

## Installation

<UiSdkInstall name="sonner" />

## Usage

<ComponentPreview name="ui-sdk-sonner-demo" component={Demo}>

<div></div>

</ComponentPreview>

Mount `Toaster` once in your app's root layout. Call `toast` from `svelte-sonner` anywhere in the app.

```svelte
<script lang="ts">
	import { Toaster } from "$lib/components/ui/sonner/index.js";
</script>

<Toaster />
```
