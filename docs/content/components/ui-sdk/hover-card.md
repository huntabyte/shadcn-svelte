---
title: Hover Card
description: For sighted users to preview content available behind a link.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/hover-card
  api: https://ui-sdk.dev/docs/svelte/components/hover-card#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/hover-card-demo.svelte";
</script>

## Installation

<UiSdkInstall name="hover-card" />

## Usage

<ComponentPreview name="ui-sdk-hover-card-demo" component={Demo}>

<div></div>

</ComponentPreview>

Put supplemental information inside the card and keep the primary information in the trigger itself.
