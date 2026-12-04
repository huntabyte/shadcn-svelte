---
title: Kbd
description: Used to display textual user input from keyboard.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import RtlExample from "$lib/registry/bases/ui-sdk/examples/kbd-rtl.svelte";
</script>

<ComponentPreview name="ui-sdk-kbd-demo">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="kbd" />

## Usage

```svelte
<script lang="ts">
  import * as Kbd from "$lib/components/ui/kbd/index.js";
</script>
```

```svelte
<Kbd.Root>B</Kbd.Root>
```

## Composition

Use the following composition to build `Kbd` and `KbdGroup`:

```text
Kbd
KbdGroup
├── Kbd
└── Kbd
```

## Group

Use the `Kbd.Group` component to group keyboard keys together.

<ComponentPreview name="ui-sdk-kbd-group-demo">

<div></div>

</ComponentPreview>

## Button

Use the `Kbd.Root` component inside a `Button` component to display a keyboard key inside a button.

<ComponentPreview name="ui-sdk-kbd-button-demo">

<div></div>

</ComponentPreview>

## Tooltip

You can use the `Kbd.Root` component inside a `Tooltip` component to display a tooltip with a keyboard key.

<ComponentPreview name="ui-sdk-kbd-tooltip-demo">

<div></div>

</ComponentPreview>

## Input Group

You can use the `Kbd.Root` component inside a `InputGroup.Addon` component to display a keyboard key inside an input group.

<ComponentPreview name="ui-sdk-kbd-input-group-demo">

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set the surrounding direction for prose. Use `dir="ltr"` on a key combination when the shortcut notation should stay in left-to-right order.

<ComponentPreview name="ui-sdk-kbd-rtl" direction="rtl" component={RtlExample}>

<div></div>

</ComponentPreview>

## API Reference

`Kbd.Root` renders a native `<kbd>` element. `Kbd.Group` groups keys that make up one shortcut.
