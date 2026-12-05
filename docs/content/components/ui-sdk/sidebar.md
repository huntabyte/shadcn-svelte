---
title: Sidebar
description: A composable, themeable and customizable sidebar component.
component: true
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/sidebar-demo.svelte";
	import Controlled from "$lib/registry/bases/ui-sdk/examples/sidebar-controlled.svelte";
	import MenuParts from "$lib/registry/bases/ui-sdk/examples/sidebar-menu-parts.svelte";
	import ExternalLinkIcon from "@lucide/svelte/icons/external-link";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<ComponentPreview name="ui-sdk-sidebar-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="sidebar" />

## Usage

```svelte
<script lang="ts">
  import * as Sidebar from "$lib/components/ui/sidebar/index.js";
</script>

<Sidebar.Provider>
  <Sidebar.Root collapsible="icon">
    <Sidebar.Header>Workspace</Sidebar.Header>
    <Sidebar.Content>
      <Sidebar.Group>
        <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <Sidebar.MenuButton tooltipContent="Overview"
              >Overview</Sidebar.MenuButton
            >
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Group>
    </Sidebar.Content>
    <Sidebar.Rail />
  </Sidebar.Root>
  <Sidebar.Inset>
    <Sidebar.Trigger />
  </Sidebar.Inset>
</Sidebar.Provider>
```

## Composition

Place a `Sidebar.Provider` around the sidebar and the content it affects. Use `Sidebar.Root` for the navigation and `Sidebar.Inset` for the page beside it. The provider supplies state to the sidebar controls.

```text
Sidebar.Provider
├── Sidebar.Root
│   ├── Sidebar.Header
│   ├── Sidebar.Content
│   │   └── Sidebar.Group
│   ├── Sidebar.Footer
│   └── Sidebar.Rail
└── Sidebar.Inset
    └── Sidebar.Trigger
```

## Structure

The header and footer stay outside the scrollable group list. Put workspace and account controls there, and put the navigation groups inside the content.

## SidebarProvider

Use `bind:open` for the desktop open state, or use `onOpenChange` to observe changes. The provider maintains the mobile sheet state separately.

### Props

| Prop           | Type                      | Description                                                          |
| -------------- | ------------------------- | -------------------------------------------------------------------- |
| `open`         | `boolean`                 | Starts open by default. Bind this prop to control the desktop state. |
| `onOpenChange` | `(open: boolean) => void` | Called when a desktop sidebar control changes the state.             |

### Width

Set `--sidebar-width` and `--sidebar-width-icon` in the provider's `style` prop. The sidebar source also defines `SIDEBAR_WIDTH_MOBILE` for the mobile sheet.

### Keyboard Shortcut

Press Command+B on macOS or Control+B on other platforms to toggle the sidebar. Change `SIDEBAR_KEYBOARD_SHORTCUT` in the installed sidebar's `constants.ts` to customize the key.

## Sidebar

### Props

| Prop          | Values                         | Description                                                                 |
| ------------- | ------------------------------ | --------------------------------------------------------------------------- |
| `side`        | `left`, `right`                | The screen edge that holds the sidebar. Defaults to `left`.                 |
| `variant`     | `sidebar`, `floating`, `inset` | The sidebar layout. Pair `inset` with `Sidebar.Inset` for the main content. |
| `collapsible` | `offcanvas`, `icon`, `none`    | Hide the collapsed panel, retain an icon rail, or keep the panel visible.   |

## useSidebar

Call `useSidebar()` from a component rendered inside the provider. Read `sidebar.open`, `sidebar.openMobile`, `sidebar.state`, and `sidebar.isMobile` from the returned object. Use `sidebar.toggle()` to switch the state appropriate to the viewport.

## SidebarHeader

Put workspace switching or the primary identity in `Sidebar.Header`.

## SidebarFooter

Put account controls or other persistent actions in `Sidebar.Footer`.

## SidebarContent

Place scrollable navigation inside `Sidebar.Content`. The header and footer stay visible when the contents scroll.

## SidebarGroup

Use `Sidebar.GroupLabel` to label a section and `Sidebar.GroupContent` around its items. Use `Sidebar.GroupAction` for an action that applies to the whole group.

## SidebarMenu

Compose a list with `Sidebar.Menu` and `Sidebar.MenuItem`. Add buttons, actions, badges, or nested menus to an item as needed.

<ComponentPreview name="ui-sdk-sidebar-menu-parts" component={MenuParts}>

<div></div>

</ComponentPreview>

## SidebarMenuButton

Use `isActive` for the current item and `tooltipContent` to supply a label when the sidebar collapses to icons. Render an anchor through the `child` snippet and spread the provided props when the item is a link.

## SidebarMenuAction

Add an adjacent button with `Sidebar.MenuAction`. Give icon-only actions an accessible name.

## SidebarMenuSub

Use `Sidebar.MenuSub`, `Sidebar.MenuSubItem`, and `Sidebar.MenuSubButton` to present nested links below a parent item.

## SidebarMenuBadge

Use `Sidebar.MenuBadge` for contextual values such as an unread count.

## SidebarMenuSkeleton

Render `Sidebar.MenuSkeleton` in the list while the menu data is loading. Set `showIcon` when the loaded items include icons.

## SidebarTrigger

Place `Sidebar.Trigger` where it remains accessible when the panel is collapsed. It toggles the desktop sidebar or opens the mobile sheet.

## SidebarRail

Add `Sidebar.Rail` inside the root for a narrow desktop toggle along the sidebar edge.

## Controlled Sidebar

Bind the provider's `open` prop to state when the sidebar needs to coordinate with the rest of the application.

<ComponentPreview name="ui-sdk-sidebar-controlled" component={Controlled}>

<div></div>

</ComponentPreview>

## Theming

Use the existing sidebar theme variables, such as `--sidebar`, `--sidebar-foreground`, `--sidebar-accent`, and `--sidebar-border`, to change the installed sidebar's colors.

## Styling

Style expanded and collapsed layouts with the root's `data-state` and `data-collapsible` attributes. The menu button exposes `data-active` for the current item.

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

Set `dir="rtl"` around the layout and choose `side="right"` when the panel should appear on the right.

<Button href="/view/ui-sdk-nova/sidebar-rtl" target="_blank" rel="noreferrer" class="mt-6 no-underline!" size="sm">
  View RTL Sidebar <ExternalLinkIcon />
  <span class="sr-only">(opens in a new tab)</span>
</Button>
