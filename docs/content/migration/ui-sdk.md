---
title: Bits UI to UI SDK
description: Move an existing shadcn-svelte project to UI SDK one component at a time.
---

<script>
	import PMExecute from "$lib/components/pm-execute.svelte";
</script>

Migrate the components you use as you are ready to update their call sites. Bits UI and UI SDK can coexist in the same project, and a project without a `base` setting continues to install Bits UI by default.

## Before you start

- Use Svelte 5.33 or later and Tailwind CSS v4. If your project uses an older version, follow the [Svelte 5](/docs/migration/svelte-5) and [Tailwind CSS v4](/docs/migration/tailwind-v4) guides first.
- Start from a clean branch or commit your current work. Run your usual type check and build to establish a baseline.
- Check `components.json` for your style and aliases. Inventory the installed components and the app code that imports them, including any direct imports from `bits-ui`.

## Migrate one component

1. Pick a component and check how your app uses it. Start with shared dependencies that the target component requires, especially if those wrappers have custom props. Make a note of custom styles and behavior to carry over.
2. Install the UI SDK version with `--base ui-sdk`. This selects the base for this invocation and uses your configured style and install path.

   <PMExecute command="shadcn-svelte@latest add select --base ui-sdk" />

3. The CLI prompts before replacing existing files. Review the component and any registry dependencies it will install together. After installing, review the diff and reapply your customizations. Use a separate checkout to compare the generated version with a heavily customized component before replacing it.
4. Update the app code that uses the component. Keep related parts on the same base. For example, replace a Select root, trigger, and options together. Use the [UI SDK component docs](/docs/components/ui-sdk) for the specific props and composition.
5. Run your type check, then test the migrated interactions. For Select, exercise keyboard selection, Escape, the cleared value, and form submission. For dialogs and menus, check initial focus and focus return. Test right-to-left behavior where your app uses it.

The installer writes the new registry files over matching paths. Before removing old files that the new version does not use, check for direct imports elsewhere in your app.

Both bases use the same configured UI directory. If two call sites need different versions of the same component during the transition, give one copy a distinct import path and keep its base-specific parts and dependencies together.

### Example: Select

A Bits UI Select can declare single selection with `type="single"`. UI SDK Select uses single selection by default, uses `multiple` for multiple selection, and represents an empty single selection with `null`. Adjust app state and checks for an empty value, including validation and reset behavior.

```svelte
<script lang="ts">
  import * as Select from "$lib/components/ui/select/index.js";

  const options = [
    { value: "apple", label: "Apple" },
    { value: "pear", label: "Pear" },
  ];
  let fruit = $state<string | null>(null);
</script>

<Select.Root
  items={options}
  name="favoriteFruit"
  placeholder="Select a fruit"
  bind:value={fruit}
>
  <Select.Trigger aria-label="Favorite fruit">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    {#each options as option (option.value)}
      <Select.Item value={option.value} label={option.label}
        >{option.label}</Select.Item
      >
    {/each}
  </Select.Content>
</Select.Root>
```

Other components have different changes. For example, when you supply a custom trigger, a UI SDK `render` snippet receives props to spread on the actual trigger. Check the [Dialog examples](/docs/components/ui-sdk/dialog) for that pattern.

## Make UI SDK the project default

When you want future installs to use UI SDK, add the following setting to your existing `components.json` and keep your other fields.

```json title="components.json"
{
  "base": "ui-sdk"
}
```

This changes which registry the CLI uses for subsequent installs. Existing component files, call sites, and theme settings stay in place. Migrate the remaining components individually and continue reviewing overwrite prompts. In a mixed project, pass the intended base explicitly when reinstalling a component from the other base. If you use the `update` command, select the base the existing component uses, such as `shadcn-svelte update select --base ui-sdk`.

After the last migration, search your app and installed component sources for remaining `bits-ui` imports. Remove the dependency with your package manager once nothing uses it, then run your full type check and build again.
