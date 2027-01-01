---
title: Empty
description: Use the Empty component to display an empty state.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/empty-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-empty-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="empty" />

## Usage

```svelte
<script lang="ts">
  import * as Empty from "$lib/components/ui/empty/index.js";
  import FolderCodeIcon from "@tabler/icons-svelte/icons/folder-code";
</script>
```

```svelte
<Empty.Root>
  <Empty.Header>
    <Empty.Media variant="icon">
      <FolderCodeIcon />
    </Empty.Media>
    <Empty.Title>No data</Empty.Title>
    <Empty.Description>No data found</Empty.Description>
  </Empty.Header>
  <Empty.Content>
    <Button>Add data</Button>
  </Empty.Content>
</Empty.Root>
```

## Composition

Use the following composition to build an `Empty` state:

```text
Empty
├── EmptyHeader
│   ├── EmptyMedia
│   ├── EmptyTitle
│   └── EmptyDescription
└── EmptyContent
```

## Outline

Use the `border` utility class to create an outline empty state.

<ComponentPreview name="ui-sdk-empty-outline-demo">

<div></div>

</ComponentPreview>

## Background

Use the `bg-*` and `bg-gradient-*` utilities to add a background to the empty state.

<ComponentPreview name="ui-sdk-empty-background-demo">

<div></div>

</ComponentPreview>

## Avatar

Use the `Empty.Media` component to display an avatar in the empty state.

<ComponentPreview name="ui-sdk-empty-avatar-demo">

<div></div>

</ComponentPreview>

## Avatar Group

Use the `Empty.Media` component to display an avatar group in the empty state.

<ComponentPreview name="ui-sdk-empty-avatar-group-demo">

<div></div>

</ComponentPreview>

## InputGroup

You can add an `InputGroup` component to the `Empty.Content` component.

<ComponentPreview name="ui-sdk-empty-input-group-demo">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir` on the container. Keep action buttons in their intended reading order and use logical spacing for custom layouts.

<ComponentPreview name="ui-sdk-empty-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>

## API Reference

`Empty.Root` wraps the empty state. Use `Empty.Header` for the media, title, and description, and `Empty.Content` for inputs or actions.
