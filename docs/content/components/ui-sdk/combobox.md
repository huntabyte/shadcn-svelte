---
title: Combobox
description: Autocomplete input with a list of suggestions.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/combobox
  api: https://ui-sdk.dev/docs/svelte/components/combobox#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/combobox-demo.svelte";
	import ComboboxRtlExample from "$lib/registry/bases/ui-sdk/examples/combobox-rtl-demo.svelte";
	import PreviewComboboxBasic from "$lib/registry/bases/ui-sdk/examples/combobox-basic-demo.svelte";
	import PreviewComboboxMultiple from "$lib/registry/bases/ui-sdk/examples/combobox-multiple-demo.svelte";
	import PreviewComboboxClear from "$lib/registry/bases/ui-sdk/examples/combobox-clear-demo.svelte";
	import PreviewComboboxGroups from "$lib/registry/bases/ui-sdk/examples/combobox-groups-demo.svelte";
	import PreviewComboboxInvalid from "$lib/registry/bases/ui-sdk/examples/combobox-invalid-demo.svelte";
	import PreviewComboboxDisabled from "$lib/registry/bases/ui-sdk/examples/combobox-disabled-demo.svelte";
	import PreviewComboboxAutoHighlight from "$lib/registry/bases/ui-sdk/examples/combobox-auto-highlight-demo.svelte";
	import PreviewComboboxPopup from "$lib/registry/bases/ui-sdk/examples/combobox-popup-demo.svelte";
	import PreviewComboboxInputGroup from "$lib/registry/bases/ui-sdk/examples/combobox-input-group-demo.svelte";
	import ComboboxCustom from "$lib/registry/bases/ui-sdk/examples/combobox-custom-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-combobox-demo" component={Demo} description="A combobox with a list of frameworks.">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="combobox" />

## Usage

Render a `Combobox.Item` for each option in `Combobox.List`. UI SDK filters the declared items as the user types. Give the input a visible label or an accessible name.

```svelte
<script lang="ts">
  import * as Combobox from "$lib/components/ui/combobox/index.js";

  const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
</script>

<Combobox.Root>
  <Combobox.Input aria-label="Framework" placeholder="Select a framework" />
  <Combobox.Content>
    <Combobox.Empty>No items found.</Combobox.Empty>
    <Combobox.List>
      {#each frameworks as framework (framework)}
        <Combobox.Item value={framework}>{framework}</Combobox.Item>
      {/each}
    </Combobox.List>
  </Combobox.Content>
</Combobox.Root>
```

## Composition

### Simple

Use an input and a flat list. See [Basic](#basic).

```text
Combobox.Root
├── Combobox.Input
└── Combobox.Content
    ├── Combobox.Empty
    └── Combobox.List
        ├── Combobox.Item
        └── Combobox.Item
```

### With chips

Use `multiple` with removable chips and a chips input. See [Multiple](#multiple).

```text
Combobox.Root
├── Combobox.Chips
│   ├── Combobox.Chip
│   └── Combobox.ChipsInput
└── Combobox.Content
    ├── Combobox.Empty
    └── Combobox.List
        ├── Combobox.Item
        └── Combobox.Item
```

### With groups

Render each group with its label and items. Add separators between sections. See [Groups](#groups).

```text
Combobox.Root
├── Combobox.Input
└── Combobox.Content
    ├── Combobox.Empty
    └── Combobox.List
        ├── Combobox.Group
        │   ├── Combobox.Label
        │   ├── Combobox.Item
        │   └── Combobox.Separator
        └── Combobox.Group
            ├── Combobox.Label
            └── Combobox.Item
```

## Rendering Object Data

Pass the stored ID as an item's `value` and its display and filter text as the `label`. You can render custom content inside the item.

```svelte
<script lang="ts">
  import * as Combobox from "$lib/components/ui/combobox/index.js";

  const frameworks = [
    { label: "Next.js", value: "next" },
    { label: "SvelteKit", value: "sveltekit" },
    { label: "Nuxt", value: "nuxt" },
  ];
</script>

<Combobox.Root>
  <Combobox.Input aria-label="Framework" placeholder="Select a framework" />
  <Combobox.Content>
    <Combobox.Empty>No items found.</Combobox.Empty>
    <Combobox.List>
      {#each frameworks as framework (framework.value)}
        <Combobox.Item value={framework.value} label={framework.label}>
          {framework.label}
        </Combobox.Item>
      {/each}
    </Combobox.List>
  </Combobox.Content>
</Combobox.Root>
```

## Multiple Selection

Set `multiple` on the root and bind `value` to an array. Render one chip per selected item. Bind the chips container to the popup’s `anchor` to match its width.

```svelte
<script lang="ts">
  import * as Combobox from "$lib/components/ui/combobox/index.js";

  const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
  let value = $state<string[]>([]);
  let anchor = $state<HTMLDivElement | null>(null);
</script>

<Combobox.Root multiple bind:value>
  <Combobox.Chips bind:ref={anchor}>
    {#each value as framework (framework)}
      <Combobox.Chip value={framework}>{framework}</Combobox.Chip>
    {/each}
    <Combobox.ChipsInput aria-label="Frameworks" placeholder="Add framework" />
  </Combobox.Chips>
  <Combobox.Content {anchor}>
    <Combobox.Empty>No items found.</Combobox.Empty>
    <Combobox.List>
      {#each frameworks as framework (framework)}
        <Combobox.Item value={framework}>{framework}</Combobox.Item>
      {/each}
    </Combobox.List>
  </Combobox.Content>
</Combobox.Root>
```

## Basic

A combobox with a list of frameworks.

<ComponentPreview name="ui-sdk-combobox-basic-demo" component={PreviewComboboxBasic}>

<div></div>

</ComponentPreview>

## Multiple

Use `multiple` and `Combobox.Chips` to select more than one framework.

<ComponentPreview name="ui-sdk-combobox-multiple-demo" component={PreviewComboboxMultiple}>

<div></div>

</ComponentPreview>

## Clear Button

Use `showClear` on the input to show a button that clears the selection.

<ComponentPreview name="ui-sdk-combobox-clear-demo" component={PreviewComboboxClear}>

<div></div>

</ComponentPreview>

## Groups

Use `Combobox.Group`, `Combobox.Label`, and `Combobox.Separator` to organize the list.

<ComponentPreview name="ui-sdk-combobox-groups-demo" component={PreviewComboboxGroups}>

<div></div>

</ComponentPreview>

## Custom Items

Render an `Item.Root` inside `Combobox.Item` to show the country name, continent, and code.

<ComponentPreview name="ui-sdk-combobox-custom-demo" component={ComboboxCustom}>

<div></div>

</ComponentPreview>

## Invalid

Set `aria-invalid` on the input to indicate an invalid value.

<ComponentPreview name="ui-sdk-combobox-invalid-demo" component={PreviewComboboxInvalid}>

<div></div>

</ComponentPreview>

## Disabled

Set `disabled` on `Combobox.Input` or `Combobox.Root` to disable it.

<ComponentPreview name="ui-sdk-combobox-disabled-demo" component={PreviewComboboxDisabled}>

<div></div>

</ComponentPreview>

## Auto Highlight

Use `autoHighlight` on the root to highlight the first matching item as the user types.

<ComponentPreview name="ui-sdk-combobox-auto-highlight-demo" component={PreviewComboboxAutoHighlight}>

<div></div>

</ComponentPreview>

## Popup

Render `Combobox.Trigger` through a button snippet and move the search input inside `Combobox.Content`.

<ComponentPreview name="ui-sdk-combobox-popup-demo" component={PreviewComboboxPopup}>

<div></div>

</ComponentPreview>

## Input Group

Render an `InputGroupAddon` inside `Combobox.Input` to add a leading icon.

<ComponentPreview name="ui-sdk-combobox-input-group-demo" component={PreviewComboboxInputGroup}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-combobox-rtl-demo" direction="rtl" component={ComboboxRtlExample} align="start">

<div></div>

</ComponentPreview>

## API Reference

Use the root options for selection, open state, and filtering. Use `Combobox.Input` for inline typing or compose a `Combobox.Trigger` when the input lives in the popup.
