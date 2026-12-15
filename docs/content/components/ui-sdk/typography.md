---
title: Typography
description: Styles for headings, paragraphs, lists, etc.
component: true
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/typography-rtl.svelte";
</script>

We do not ship any typography styles by default. This page is an example of how you can use utility classes to style your text.

<ComponentPreview name="ui-sdk-typography-demo" class="[&_.preview]:!h-auto" hideCode>

<div></div>

</ComponentPreview>

## h1

<ComponentPreview name="ui-sdk-typography-h1">

<div></div>

</ComponentPreview>

## h2

<ComponentPreview name="ui-sdk-typography-h2">

<div></div>

</ComponentPreview>

## h3

<ComponentPreview name="ui-sdk-typography-h3">

<div></div>

</ComponentPreview>

## h4

<ComponentPreview name="ui-sdk-typography-h4">

<div></div>

</ComponentPreview>

## p

<ComponentPreview name="ui-sdk-typography-p">

<div></div>

</ComponentPreview>

## blockquote

<ComponentPreview name="ui-sdk-typography-blockquote">

<div></div>

</ComponentPreview>

## table

<ComponentPreview name="ui-sdk-typography-table">

<div></div>

</ComponentPreview>

## list

<ComponentPreview name="ui-sdk-typography-list">

<div></div>

</ComponentPreview>

## Inline code

<ComponentPreview name="ui-sdk-typography-inline-code">

<div></div>

</ComponentPreview>

## Lead

<ComponentPreview name="ui-sdk-typography-lead">

<div></div>

</ComponentPreview>

## Large

<ComponentPreview name="ui-sdk-typography-large">

<div></div>

</ComponentPreview>

## Small

<ComponentPreview name="ui-sdk-typography-small">

<div></div>

</ComponentPreview>

## Muted

<ComponentPreview name="ui-sdk-typography-muted">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Use HTML direction for the passage and logical alignment where needed. For mixed text, mark an isolated name or number with `<bdi>`.

<ComponentPreview name="ui-sdk-typography-rtl" direction="rtl" component={RtlExample} class="[&_.preview]:h-auto!" previewClassName="min-h-0">

<div></div>

</ComponentPreview>
