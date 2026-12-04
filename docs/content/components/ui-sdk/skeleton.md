---
title: Skeleton
description: Use to show a placeholder while content is loading.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/skeleton-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-skeleton-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="skeleton" />

## Usage

```svelte
<script lang="ts">
  import { Skeleton } from "$lib/components/ui/skeleton/index.js";
</script>
```

```svelte
<Skeleton class="h-[20px] w-[100px] rounded-full" />
```

## Avatar

<ComponentPreview name="ui-sdk-skeleton-avatar">

<div></div>

</ComponentPreview>

## Card

<ComponentPreview name="ui-sdk-skeleton-card">

<div></div>

</ComponentPreview>

## Text

<ComponentPreview name="ui-sdk-skeleton-text">

<div></div>

</ComponentPreview>

## Form

<ComponentPreview name="ui-sdk-skeleton-form">

<div></div>

</ComponentPreview>

## Table

<ComponentPreview name="ui-sdk-skeleton-table">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Mirror the final content's layout and direction while loading. Use logical alignment for skeleton rows and text lines.

<ComponentPreview name="ui-sdk-skeleton-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>
