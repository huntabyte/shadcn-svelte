import { onMount } from "svelte";
import { Tween, prefersReducedMotion } from "svelte/motion";

/**
 * Creates a cubic-bezier easing function matching the CSS cubic-bezier() specification.
 * Uses Newton-Raphson iteration to solve for the parametric t value.
 */
function createCubicBezier(x1: number, y1: number, x2: number, y2: number): (t: number) => number {
	function A(a1: number, a2: number) {
		return 1.0 - 3.0 * a2 + 3.0 * a1;
	}
	function B(a1: number, a2: number) {
		return 3.0 * a2 - 6.0 * a1;
	}
	function C(a1: number) {
		return 3.0 * a1;
	}

	function calcBezier(t: number, a1: number, a2: number) {
		return ((A(a1, a2) * t + B(a1, a2)) * t + C(a1)) * t;
	}

	function getSlope(t: number, a1: number, a2: number) {
		return 3.0 * A(a1, a2) * t * t + 2.0 * B(a1, a2) * t + C(a1);
	}

	return function (x: number): number {
		if (x === 0 || x === 1) return x;

		// Newton-Raphson iteration to find t for given x
		let t = x;
		for (let i = 0; i < 8; i++) {
			const slope = getSlope(t, x1, x2);
			if (slope === 0.0) break;
			const currentX = calcBezier(t, x1, x2) - x;
			t -= currentX / slope;
		}

		return calcBezier(t, y1, y2);
	};
}

/**
 * CSS `ease` easing function: cubic-bezier(0.25, 0.1, 0.25, 1.0)
 * Gentle acceleration then strong deceleration — matches Recharts' default.
 */
export const ease = createCubicBezier(0.25, 0.1, 0.25, 1.0);

function tween(duration: number) {
	return {
		type: "tween",
		duration: () => (prefersReducedMotion.current ? 0 : duration),
		easing: ease,
	} as const;
}

export const defaultMotion = tween(1500);
const bar = tween(400);
export const defaultBarMotion = { x: bar, width: bar, y: bar, height: bar };
export const defaultClipMotion = { width: defaultMotion };

export function lineDraw() {
	return { duration: defaultMotion.duration(), easing: ease };
}

/** LayerChart starts its own sweep at zero. Animate from the pie's right edge instead. */
export function createPieAnimation() {
	const startAngle = Math.PI / 2;
	const endAngle = startAngle - 2 * Math.PI;
	const angle = new Tween(startAngle, {
		...defaultMotion,
		delay: prefersReducedMotion.current ? 0 : 400,
	});
	onMount(() => {
		angle.target = endAngle;
	});
	return {
		startAngle,
		get current() {
			return angle.current;
		},
		get complete() {
			return angle.current === endAngle;
		},
	};
}

/** Start once the chart has a size so labels and points follow the marks. */
export function createRevealAnimation(ready: () => boolean) {
	return Tween.of(() => (ready() ? 1 : 0), defaultMotion);
}
