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
	import InputOtpPatternExample from "$lib/registry/bases/ui-sdk/examples/input-otp-pattern-demo.svelte";
	import InputOtpSeparatorExample from "$lib/registry/bases/ui-sdk/examples/input-otp-separator-demo.svelte";
	import InputOtpDisabledExample from "$lib/registry/bases/ui-sdk/examples/input-otp-disabled-demo.svelte";
	import InputOtpControlledExample from "$lib/registry/bases/ui-sdk/examples/input-otp-controlled-demo.svelte";
	import InputOtpInvalidExample from "$lib/registry/bases/ui-sdk/examples/input-otp-invalid-demo.svelte";
	import InputOtpFourDigitsExample from "$lib/registry/bases/ui-sdk/examples/input-otp-four-digits-demo.svelte";
	import InputOtpAlphanumericExample from "$lib/registry/bases/ui-sdk/examples/input-otp-alphanumeric-demo.svelte";
	import InputOtpFormExample from "$lib/registry/bases/ui-sdk/examples/input-otp-form-demo.svelte";
	import InputOtpRtlExample from "$lib/registry/bases/ui-sdk/examples/input-otp-rtl-demo.svelte";
</script>

<ComponentPreview name="ui-sdk-input-otp-demo" component={Demo}>

<div></div>

</ComponentPreview>

## Installation

<UiSdkInstall name="input-otp" />

## Usage

Set the expected code length on the root and provide each slot with its zero-based index.

Set `maxLength` to the number of characters and give each slot a zero-based `index`. Bind `value` to read the code as it changes.

## About

The input uses one form control with a visual slot for each character. It supports pasting and one-time code autofill.

## Composition

Create one `InputOTP.Slot` per index and place the slots in `InputOTP.Group`. Add an optional separator between groups.

## Pattern

Use the SDK’s built-in `digits`, `letters`, and `alphanumeric` patterns or pass a regular expression. The component exports `REGEXP_ONLY_DIGITS`, `REGEXP_ONLY_CHARS`, and `REGEXP_ONLY_DIGITS_AND_CHARS` for shared validation.

<ComponentPreview name="ui-sdk-input-otp-pattern-demo" component={InputOtpPatternExample}>

<div></div>

</ComponentPreview>

## Separator

<ComponentPreview name="ui-sdk-input-otp-separator-demo" component={InputOtpSeparatorExample}>

<div></div>

</ComponentPreview>

## Disabled

<ComponentPreview name="ui-sdk-input-otp-disabled-demo" component={InputOtpDisabledExample}>

<div></div>

</ComponentPreview>

## Controlled

<ComponentPreview name="ui-sdk-input-otp-controlled-demo" component={InputOtpControlledExample}>

<div></div>

</ComponentPreview>

## Invalid

<ComponentPreview name="ui-sdk-input-otp-invalid-demo" component={InputOtpInvalidExample}>

<div></div>

</ComponentPreview>

## Four Digits

<ComponentPreview name="ui-sdk-input-otp-four-digits-demo" component={InputOtpFourDigitsExample}>

<div></div>

</ComponentPreview>

## Alphanumeric

<ComponentPreview name="ui-sdk-input-otp-alphanumeric-demo" component={InputOtpAlphanumericExample}>

<div></div>

</ComponentPreview>

## Form

<ComponentPreview name="ui-sdk-input-otp-form-demo" component={InputOtpFormExample}>

<div></div>

</ComponentPreview>

## RTL

See the [RTL guide](/docs/rtl) for project setup and direction overrides.

<ComponentPreview name="ui-sdk-input-otp-rtl-demo" direction="rtl" component={InputOtpRtlExample}>

<div></div>

</ComponentPreview>

## API Reference

Use `maxLength` for the number of slots and `bind:value` to read the entire code. Pass `name` and `required` to participate in form validation.
