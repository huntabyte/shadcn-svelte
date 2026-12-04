---
title: Avatar
description: An image element with a fallback for representing the user.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/avatar
  api: https://ui-sdk.dev/docs/svelte/components/avatar#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/avatar-demo.svelte";
	import AvatarBasicExample from "$lib/registry/bases/ui-sdk/examples/avatar-basic-demo.svelte";
	import AvatarBadgeExample from "$lib/registry/bases/ui-sdk/examples/avatar-badge-demo.svelte";
	import AvatarBadgeIconExample from "$lib/registry/bases/ui-sdk/examples/avatar-badge-icon-demo.svelte";
	import AvatarGroupExample from "$lib/registry/bases/ui-sdk/examples/avatar-group-demo.svelte";
	import AvatarGroupCountExample from "$lib/registry/bases/ui-sdk/examples/avatar-group-count-demo.svelte";
	import AvatarGroupCountIconExample from "$lib/registry/bases/ui-sdk/examples/avatar-group-count-icon-demo.svelte";
	import AvatarSizeExample from "$lib/registry/bases/ui-sdk/examples/avatar-size-demo.svelte";
	import AvatarDropdownExample from "$lib/registry/bases/ui-sdk/examples/avatar-dropdown-demo.svelte";
	import AvatarRtlExample from "$lib/registry/bases/ui-sdk/examples/avatar-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-avatar-demo" component={Demo} previewClassName="h-72">

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="avatar" />

## Usage

Provide alt text for an informative image. Add a fallback for when the image is loading or unavailable.

## Composition

Place `Avatar.Image` and `Avatar.Fallback` inside `Avatar.Root`. Use `Avatar.Group` and `Avatar.GroupCount` to display a member stack.

## Basic

<ComponentPreview name="ui-sdk-avatar-basic-demo" component={AvatarBasicExample}>

<div></div>

</ComponentPreview>

## Badge

<ComponentPreview name="ui-sdk-avatar-badge-demo" component={AvatarBadgeExample}>

<div></div>

</ComponentPreview>

## Badge with Icon

<ComponentPreview name="ui-sdk-avatar-badge-icon-demo" component={AvatarBadgeIconExample}>

<div></div>

</ComponentPreview>

## Avatar Group

<ComponentPreview name="ui-sdk-avatar-group-demo" component={AvatarGroupExample}>

<div></div>

</ComponentPreview>

## Avatar Group Count

<ComponentPreview name="ui-sdk-avatar-group-count-demo" component={AvatarGroupCountExample}>

<div></div>

</ComponentPreview>

## Avatar Group with Icon

<ComponentPreview name="ui-sdk-avatar-group-count-icon-demo" component={AvatarGroupCountIconExample}>

<div></div>

</ComponentPreview>

## Sizes

<ComponentPreview name="ui-sdk-avatar-size-demo" component={AvatarSizeExample}>

<div></div>

</ComponentPreview>

## Dropdown

<ComponentPreview name="ui-sdk-avatar-dropdown-demo" component={AvatarDropdownExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-avatar-rtl-demo" direction="rtl" component={AvatarRtlExample} previewClassName="h-72">

<div></div>

</ComponentPreview>

## API Reference

Set `size` to `sm`, `default`, or `lg` on `Avatar.Root`. Give meaningful images alt text and keep decorative badges hidden from assistive technology.

### Avatar

`Avatar.Root` sets the frame and accepts `size` values of `sm`, `default`, and `lg`.

### AvatarImage

Use `Avatar.Image` with `src` and `alt`. When the image is decorative and an adjacent label names the person, use an empty `alt`.

### AvatarFallback

Use `Avatar.Fallback` for initials or another placeholder. Set `delay` in milliseconds if you want to wait briefly for the image to load.

### AvatarBadge

Use `Avatar.Badge` for a status marker. Provide the status in accessible text if users need it to understand the avatar.

### AvatarGroup

Place avatars in `Avatar.Group` to space them as a stack.

### AvatarGroupCount

Use `Avatar.GroupCount` to show how many additional avatars are represented by the group.
