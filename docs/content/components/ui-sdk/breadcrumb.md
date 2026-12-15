---
title: Breadcrumb
description: Displays the path to the current resource using a hierarchy of links.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/breadcrumb-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-breadcrumb-demo" previewClassName="p-2">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="breadcrumb" />

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Breadcrumb from "$lib/components/ui/breadcrumb/index.js";
</script>
```

```svelte showLineNumbers
<Breadcrumb.Root>
  <Breadcrumb.List>
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/">Home</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Link href="/components">Components</Breadcrumb.Link>
    </Breadcrumb.Item>
    <Breadcrumb.Separator />
    <Breadcrumb.Item>
      <Breadcrumb.Page>Breadcrumb</Breadcrumb.Page>
    </Breadcrumb.Item>
  </Breadcrumb.List>
</Breadcrumb.Root>
```

## Composition

Use the following composition to build a `Breadcrumb`:

```text
Breadcrumb
└── BreadcrumbList
    ├── BreadcrumbItem
    │   └── BreadcrumbLink
    ├── BreadcrumbSeparator
    ├── BreadcrumbItem
    │   └── BreadcrumbLink
    ├── BreadcrumbSeparator
    └── BreadcrumbItem
        └── BreadcrumbPage
```

## Basic

A basic breadcrumb with a home link and a components link.

<ComponentPreview name="ui-sdk-breadcrumb-basic">

<div></div>

</ComponentPreview>

## Custom separator

Use a custom component as `children` for `<Breadcrumb.Separator />` to create a custom separator.

<ComponentPreview name="ui-sdk-breadcrumb-separator">

<div></div>

</ComponentPreview>

## Dropdown

You can compose `<Breadcrumb.Item />` with a `<DropdownMenu />` to create a dropdown in the breadcrumb.

<ComponentPreview name="ui-sdk-breadcrumb-dropdown">

<div></div>

</ComponentPreview>

## Collapsed

We provide a `<Breadcrumb.Ellipsis />` component to show a collapsed state when the breadcrumb is too long.

<ComponentPreview name="ui-sdk-breadcrumb-ellipsis" previewClassName="p-2">

<div></div>

</ComponentPreview>

## Link component

To use a link just add the `href` prop to `<Breadcrumb.Link />`.

<ComponentPreview name="ui-sdk-breadcrumb-link">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set the direction on the navigation container. Point a custom arrow icon along the reading direction, for example by adding `rtl:rotate-180`.

<ComponentPreview name="ui-sdk-breadcrumb-rtl" direction="rtl" component={RtlExample} previewClassName="p-2">

<div></div>

</ComponentPreview>

## API Reference

`Breadcrumb.Root` renders the labeled navigation. Use `Breadcrumb.List` with `Breadcrumb.Item`, and use `Breadcrumb.Page` to identify the current page.
