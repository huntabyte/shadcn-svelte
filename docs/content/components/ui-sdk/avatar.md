---
title: Avatar
description: An image element with a fallback for representing the user.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/avatar
  api: https://ui-sdk.dev/docs/svelte/components/avatar#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/avatar-demo.svelte";
</script>

## Installation

<UiSdkInstall name="avatar" />

## Usage

<ComponentPreview name="ui-sdk-avatar-demo" component={Demo}>

<div></div>

</ComponentPreview>

Provide alt text for an informative image. Add a fallback for when the image is loading or unavailable.
