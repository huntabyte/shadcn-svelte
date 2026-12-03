---
title: Right-to-Left
description: Set up right-to-left layouts with UI SDK and Bits UI.
---

<script>
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import PMExecute from "$lib/components/pm-execute.svelte";
</script>

Try the sign-in card in English, Arabic, or Hebrew. The preview updates its layout and language together.

<figure>

<ComponentPreview name="ui-sdk-card-rtl" direction="rtl" hideCode previewClassName="min-h-0" class="mb-3" />

<figcaption>A sign-in card with switchable reading direction.</figcaption>

</figure>

## Set the document direction

Set both `lang` and `dir` on the root HTML element. The language identifies the text for screen readers and locale-aware formatting. The direction sets the default reading order for the document.

For a SvelteKit app that always uses Arabic, edit `src/app.html` and update its opening tag.

```html
<html lang="ar" dir="rtl"></html>
```

For a multilingual app, render both attributes from the selected locale in the initial HTML. For example, Arabic and Hebrew use `rtl`, and English uses `ltr`.

## Install components for RTL layouts

Initialize a new project with the RTL option.

<PMExecute command="shadcn-svelte@latest init --rtl" />

For a project that already has a configuration, set `rtl` to `true`.

```json title="components.json"
{
  "rtl": true
}
```

The CLI converts supported directional utilities when you add or update components. It keeps intentionally physical placements, such as a side prop set to `left`. Set the HTML direction separately before hydration. [Components configuration](/docs/components-json#rtl)

## Override direction in one section

Set `dir` on an enclosing element to change its reading direction. A nested region can set `dir="ltr"` again. Apply `lang` where the language changes. Wrap an isolated name, number, or account identifier with `<bdi>` when the surrounding sentence contains text of another direction.

```svelte
<section lang="he" dir="rtl">
  <p>מספר ההזמנה הוא <bdi>ORD-1234</bdi>.</p>
  <pre lang="en" dir="ltr">npm run dev</pre>
</section>
```

## UI SDK

UI SDK reads the computed direction of its controls. Horizontal navigation and logical popup alignment adapt from the surrounding HTML, without a direction provider. Try local direction overrides in the UI SDK Tabs example. [Direction preview](/docs/components/ui-sdk/direction)

If you supply a popup container elsewhere in the DOM, give that container the intended direction so the popup inherits it. This also applies to popup content routed through a portal fallback. Logical `start` and `end` alignment follows reading direction. A physical side such as `right` still names the right edge.

## Bits UI

The shadcn-svelte Bits UI wrappers follow the closest HTML direction after hydration, including for popup content rendered in a portal. Set `dir` on a wrapper when you need to specify its direction during server rendering.

If you import a primitive directly from `bits-ui`, check whether it defaults to LTR and pass its `dir` prop where applicable. For example, a Bits UI Slider uses that prop for keyboard and pointer input.

```svelte
<script lang="ts">
  import { Slider } from "$lib/components/ui/slider/index.js";
</script>

<div lang="ar" dir="rtl">
  <Slider type="single" value={50} dir="rtl" aria-label="مستوى الصوت" />
</div>
```

Check the direction props for the individual primitive. [Bits UI Slider documentation](https://bits-ui.com/docs/components/slider)

## Style directional elements

Use logical utilities such as `ps-3`, `pe-3`, `ms-auto`, `start-0`, and `text-start` so spacing and placement follow reading direction. Mirror navigation chevrons when their meaning depends on the direction of travel. Status icons and logos generally keep their orientation.
