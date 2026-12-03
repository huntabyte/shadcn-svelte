---
title: Toast
description: Temporary notifications with optional actions and screen reader announcements.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/toast
  api: https://ui-sdk.dev/docs/svelte/components/toast#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/toast-demo.svelte";
	import ToastTypes from "$lib/registry/bases/ui-sdk/examples/toast-types.svelte";
	import ToastPromise from "$lib/registry/bases/ui-sdk/examples/toast-promise.svelte";
</script>

## Installation

<UiSdkInstall name="toast" />

## Usage

<ComponentPreview name="ui-sdk-toast-demo" component={Demo}>

<div></div>

</ComponentPreview>

Mount `Toaster` once in your app's root layout to display notifications from the shared `toast` function. Call `toast.success`, `toast.info`, `toast.warning`, or `toast.error` to show a notification with a matching status icon.

```svelte
<script lang="ts">
  import { Toaster } from "$lib/components/ui/toast/index.js";

  let { children } = $props();
</script>

{@render children()}
<Toaster />
```

Call the shared function after an action completes.

```ts
import { toast } from "$lib/components/ui/toast/index.js";

toast.success("Changes saved", {
  description: "Your preferences are up to date.",
});
```

The preview uses `createToaster()` with its own queue. Pass that queue to `Toaster` when you want a separate region, such as a local demo. To customize the markup, compose `ToastRegion` and `Toast` with the title, description, action, and close parts.

[Sonner](/docs/components/ui-sdk/sonner) is also available as a separate notification component.

## Types

Use `toast.success`, `toast.error`, `toast.info`, or `toast.warning` for a status with a matching presentation. Call `toast(message)` for a neutral update.

<ComponentPreview name="ui-sdk-toast-types" component={ToastTypes}>

<div></div>

</ComponentPreview>

## Action

Pass an action with a `label` and `onAction` function. Use actions for short follow-up tasks such as Undo. An action button is already rendered by the styled Toaster.

## Promise

Use `toast.promise` to show pending, success, and error messages in one toast while asynchronous work completes.

<ComponentPreview name="ui-sdk-toast-promise" component={ToastPromise}>

<div></div>

</ComponentPreview>

## API Reference

The [UI SDK API reference](https://ui-sdk.dev/docs/svelte/components/toast#api-reference) lists the primitive options, callbacks, and state available to these components.
