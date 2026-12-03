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
