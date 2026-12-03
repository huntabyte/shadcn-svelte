---
title: Input OTP
description: Accessible one-time password component with copy-paste functionality.
component: true
links:
  doc: https://ui-sdk.dev/docs/svelte/components/otp-input
  api: https://ui-sdk.dev/docs/svelte/components/otp-input#api-reference
---

<script>
	import UiSdkInstall from "$lib/components/ui-sdk-install.svelte";
	import ComponentPreview from "$lib/components/component-preview.svelte";
	import Demo from "$lib/registry/bases/ui-sdk/examples/input-otp-demo.svelte";
</script>

## Installation

<UiSdkInstall name="input-otp" />

## Usage

<ComponentPreview name="ui-sdk-input-otp-demo" component={Demo}>

<div></div>

</ComponentPreview>

Set the expected code length on the root and provide each slot with its zero-based index.

Set `maxLength` to the number of characters and give each slot a zero-based `index`. Bind `value` to read the code as it changes.
