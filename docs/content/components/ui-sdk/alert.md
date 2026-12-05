---
title: Alert
description: Displays a callout for user attention.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/alert-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-alert-demo" previewClassName="h-auto p-6 sm:h-72 min-h-0">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="alert" />

## Usage

```svelte showLineNumbers
<script lang="ts">
  import * as Alert from "$lib/components/ui/alert/index.js";
</script>
```

```svelte showLineNumbers
<Alert.Root>
  <InfoIcon />
  <Alert.Title>Heads up!</Alert.Title>
  <Alert.Description>
    You can add components and dependencies to your app using the cli.
  </Alert.Description>
  <Alert.Action>
    <Button variant="outline">Enable</Button>
  </Alert.Action>
</Alert.Root>
```

## Composition

Use the following composition to build an `Alert`:

```text
Alert
├── Icon
├── AlertTitle
├── AlertDescription
└── AlertAction
```

## Basic

A basic alert with an icon, title and description.

<ComponentPreview name="ui-sdk-alert-basic" previewClassName="h-auto sm:h-72 p-6 min-h-0">

<div></div>

</ComponentPreview>

## Destructive

Use `variant="destructive"` to create a destructive alert.

<ComponentPreview name="ui-sdk-alert-destructive" previewClassName="h-auto sm:h-72 p-6 min-h-0">

<div></div>

</ComponentPreview>

## Action

Use `Alert.Action` to add a button or other action element to the alert.

<ComponentPreview name="ui-sdk-alert-action" previewClassName="h-auto sm:h-72 p-6 min-h-0">

<div></div>

</ComponentPreview>

## Custom Colors

You can customize the alert colors by adding custom classes such as `bg-amber-50 dark:bg-amber-950` to the `Alert.Root` component.

<ComponentPreview name="ui-sdk-alert-colors" previewClassName="h-auto sm:h-72 p-6 min-h-0">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Use a right-to-left container for translated alerts. Give action links their own accessible labels and use logical positioning when overriding their layout.

<ComponentPreview name="ui-sdk-alert-rtl" direction="rtl" component={RtlExample} previewClassName="h-auto sm:h-72 p-6 min-h-0">

<div></div>

</ComponentPreview>

## API Reference

`Alert.Root` accepts div attributes and the `default` or `destructive` variant. Add `Alert.Title` and `Alert.Description` for the message and `Alert.Action` for an optional control.
