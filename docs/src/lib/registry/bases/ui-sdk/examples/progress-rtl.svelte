<script lang="ts">
	import { Progress } from "$lib/registry/bases/ui-sdk/ui/progress/index.js";

	const value = 56;
	const format = new Intl.NumberFormat("ar-EG", { style: "percent" });
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<div class="mb-2 flex justify-between text-sm" aria-hidden="true">
		<span>تقدّم الرفع</span>
		<span>{format.format(value / 100)}</span>
	</div>
	<Progress
		{value}
		max={100}
		aria-label="تقدّم الرفع"
		aria-valuetext={format.format(value / 100)}
	/>
</div>
