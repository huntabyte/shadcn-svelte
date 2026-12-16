<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { ArcChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData = [
		{ browser: "other", visitors: 90, color: "var(--color-other)" },
		{ browser: "edge", visitors: 173, color: "var(--color-edge)" },
		{ browser: "firefox", visitors: 187, color: "var(--color-firefox)" },
		{ browser: "safari", visitors: 200, color: "var(--color-safari)" },
		{ browser: "chrome", visitors: 275, color: "var(--color-chrome)" },
	];

	const chartConfig = {
		visitors: { label: "Visitors" },
		chrome: { label: "Chrome", color: "var(--chart-1)" },
		safari: { label: "Safari", color: "var(--chart-2)" },
		firefox: { label: "Firefox", color: "var(--chart-3)" },
		edge: { label: "Edge", color: "var(--chart-4)" },
		other: { label: "Other", color: "var(--chart-5)" },
	} satisfies Chart.ChartConfig;

	const innerR = 30;
	const outerR = 100;
	const band = (outerR - innerR) / chartData.length;
	const gridRadii = chartData.map((_, i) => innerR + (i + 0.5) * band);
	const maxVisitors = Math.max(...chartData.map((d) => d.visitors));
	const spokeAngles = Array.from(
		{ length: Math.ceil(maxVisitors / 20) },
		(_, i) => (i * 20 * 2 * Math.PI) / maxVisitors
	);
</script>

<Card.Root class="flex flex-col">
	<Card.Header class="items-center pb-0">
		<Card.Title>Radial Chart - Grid</Card.Title>
		<Card.Description>January - June 2024</Card.Description>
	</Card.Header>
	<Card.Content class="flex-1 pb-0">
		<Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-[250px]">
			<ArcChart
				label="browser"
				value="visitors"
				outerRadius={-14}
				innerRadius={-11.2}
				padding={26.4}
				range={[90, -270]}
				maxValue={maxVisitors}
				series={chartData.map((d) => ({
					key: d.browser,
					color: d.color,
					data: [d],
				}))}
				props={{
					arc: { track: false, motion: Chart.defaultMotion },
					tooltip: { context: { hideDelay: 350 } },
				}}
			>
				{#snippet belowMarks()}
					{#each gridRadii as r (r)}
						<circle
							cx="0"
							cy="0"
							{r}
							class="fill-none stroke-muted-foreground/20"
							stroke-width="1"
						/>
					{/each}
					{#each spokeAngles as angle (angle)}
						<line
							x1={innerR * Math.cos(angle)}
							y1={innerR * Math.sin(angle)}
							x2={outerR * Math.cos(angle)}
							y2={outerR * Math.sin(angle)}
							class="stroke-muted-foreground/20"
							stroke-width="1"
						/>
					{/each}
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel nameKey="browser" />
				{/snippet}
			</ArcChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-2 text-sm">
		<div class="flex items-center gap-2 leading-none font-medium">
			Trending up by 5.2% this month <TrendingUpIcon class="h-4 w-4" />
		</div>
		<div class="leading-none text-muted-foreground">
			Showing total visitors for the last 6 months
		</div>
	</Card.Footer>
</Card.Root>
