import Group from "./input-otp-group.svelte";
import Separator from "./input-otp-separator.svelte";
import Slot from "./input-otp-slot.svelte";
import Root from "./input-otp.svelte";

export const REGEXP_ONLY_DIGITS = /^\d+$/;
export const REGEXP_ONLY_CHARS = /^[a-zA-Z]+$/;
export const REGEXP_ONLY_DIGITS_AND_CHARS = /^[a-zA-Z0-9]+$/;

export {
	Root,
	Group,
	Slot,
	Separator,
	Root as InputOTP,
	Group as InputOTPGroup,
	Slot as InputOTPSlot,
	Separator as InputOTPSeparator,
};
