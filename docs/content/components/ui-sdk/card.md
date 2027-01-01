---
title: Card
description: Displays a card with header, content, and footer.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/card-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-card-demo" previewClassName="h-[30rem]">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="card" />

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Card from "$lib/components/ui/card/index.js";
</script>
```

```svelte showLineNumbers
<Card.Root>
  <Card.Header>
    <Card.Title>Card Title</Card.Title>
    <Card.Description>Card Description</Card.Description>
    <Card.Action>Card Action</Card.Action>
  </Card.Header>
  <Card.Content>
    <p>Card Content</p>
  </Card.Content>
  <Card.Footer>
    <p>Card Footer</p>
  </Card.Footer>
</Card.Root>
```

## Composition

Use the following composition to build a `Card`:

```text
Card
├── CardHeader
│   ├── CardTitle
│   ├── CardDescription
│   └── CardAction
├── CardContent
└── CardFooter
```

## Size

Use the `size="sm"` prop to set the size of the card to small. The small size variant uses smaller spacing.

<ComponentPreview name="ui-sdk-card-small" previewClassName="h-96">

<div></div>

</ComponentPreview>

## Spacing

In addition to the `size` prop, you can use the `--card-spacing` CSS variable to control the spacing between sections and the inset of card parts.

<ComponentPreview name="ui-sdk-card-spacing" previewClassName="h-[34rem]">

<div></div>

</ComponentPreview>

Use negative margins with `-mx-(--card-spacing)` to make content go edge to edge while keeping it aligned with the card inset. When the edge-to-edge content sits above a footer, use `-mb-(--card-spacing)` on `Card.Content` to remove the section gap.

<ComponentPreview name="ui-sdk-card-edge-to-edge" previewClassName="h-[24rem]">

<div></div>

</ComponentPreview>

## Image

Add an image before the card header to create a card with an image.

<ComponentPreview name="ui-sdk-card-image" previewClassName="h-[32rem]">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set the reading direction on the card or an ancestor. Use logical alignment for custom actions and content that need to follow the language.

<ComponentPreview name="ui-sdk-card-rtl" direction="rtl" component={RtlExample} previewClassName="h-[30rem]">

<div></div>

</ComponentPreview>

## API Reference

`Card.Root` accepts `size="default"` or `size="sm"`. Its Header, Title, Description, Action, Content, and Footer parts accept native attributes for their rendered elements.

## Changelog

### Spacing Variable

Set `--card-spacing` once on the root to adjust both its section gap and the insets of its header, content, and footer. A style or size change can supply a different value for the same variable.
