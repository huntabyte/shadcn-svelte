---
title: Item
description: A versatile component for displaying content with media, title, description, and actions.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/item-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-item-demo">

<div></div>

</ComponentPreview>

The `Item` component is a straightforward flex container that can house nearly any type of content. Use it to display a title, description, and actions. Group it with the `Item.Group` component to create a list of items.

## Installation

<UiSdkInstall name="item" />

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Item from "$lib/components/ui/item/index.js";
</script>
```

```svelte showLineNumbers
<Item.Root>
  <Item.Header>Item Header</Item.Header>
  <Item.Media />
  <Item.Content>
    <Item.Title>Item</Item.Title>
    <Item.Description>Item</Item.Description>
  </Item.Content>
  <Item.Actions />
  <Item.Footer>Item Footer</Item.Footer>
</Item.Root>
```

## Composition

Use the following composition to build an `Item`:

```text
ItemGroup
└── Item
    ├── ItemHeader
    ├── ItemMedia
    ├── ItemContent
    │   ├── ItemTitle
    │   └── ItemDescription
    ├── ItemActions
    └── ItemFooter
```

## Item vs Field

Use Field if you need to display a form input such as a checkbox, input, radio, or select.

If you only need to display content such as a title, description, and actions, use `Item`.

## Variant

Use the `variant` prop to change the visual style of the item.

<ComponentPreview name="ui-sdk-item-variants-demo">

<div></div>

</ComponentPreview>

## Size

Use the `size` prop to change the size of the item. Available sizes are `default`, `sm`, and `xs`.

<ComponentPreview name="ui-sdk-item-size-demo">

<div></div>

</ComponentPreview>

## Icon

Use `Item.Media` with `variant="icon"` to display an icon.

<ComponentPreview name="ui-sdk-item-icon-demo">

<div></div>

</ComponentPreview>

## Avatar

You can use `Item.Media` with `variant="avatar"` to display an avatar.

<ComponentPreview name="ui-sdk-item-avatar-demo">

<div></div>

</ComponentPreview>

## Image

Use `Item.Media` with `variant="image"` to display an image.

<ComponentPreview name="ui-sdk-item-image-demo">

<div></div>

</ComponentPreview>

## Group

Use `Item.Group` to group related items together.

<ComponentPreview name="ui-sdk-item-group-demo">

<div></div>

</ComponentPreview>

## Header

Use `Item.Header` to add a header above the item content.

<ComponentPreview name="ui-sdk-item-header-demo">

<div></div>

</ComponentPreview>

## Link

Use the `child` snippet to render the item as a link. The hover and focus states will be applied to the anchor element.

<ComponentPreview name="ui-sdk-item-link-demo">

<div></div>

</ComponentPreview>

```svelte showLineNumbers
<Item.Root>
  {#snippet child({ props })}
    <a href="/dashboard" {...props}>
      <Item.Media variant="icon">
        <HomeIcon />
      </Item.Media>
      <Item.Content>
        <Item.Title>Dashboard</Item.Title>
        <Item.Description
          >Overview of your account and activity.</Item.Description
        >
      </Item.Content>
    </a>
  {/snippet}
</Item.Root>
```

## Dropdown

<ComponentPreview name="ui-sdk-item-dropdown-demo">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Use logical margin and alignment utilities when you position media or actions. Keep action order meaningful for keyboard users.

<ComponentPreview name="ui-sdk-item-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>

## API Reference

`Item.Root` supports `default`, `outline`, and `muted` variants and `default`, `sm`, and `xs` sizes. Set `Item.Media` to `icon` or `image` to size its content.
