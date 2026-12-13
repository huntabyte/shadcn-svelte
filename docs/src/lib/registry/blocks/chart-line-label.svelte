<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scalePoint } from "d3-scale";
	import { curveNatural } from "d3-shape";
	import { LineChart, type ChartProps } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData: Chart.ChartData<"month", "desktop"> = [
		{ month: "January", desktop: 186 },
		{ month: "February", desktop: 305 },
		{ month: "March", desktop: 237 },
		{ month: "April", desktop: 73 },
		{ month: "May", desktop: 209 },
		{ month: "June", desktop: 214 },
	];

	const chartConfig = {
		desktop: { label: "Desktop", color: "var(--chart-1)" },
	} satisfies Chart.ChartConfig;
	let context = $state<ChartProps<(typeof chartData)[number]>["context"]>();
	const reveal = Chart.createRevealAnimation(() => context?.isMeasured === true);
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Line Chart - Label</Card.Title>
		<Card.Description>January - June 2024</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<LineChart
				points={{
					r: 3,
					fill: "var(--color-desktop)",
					stroke: "var(--color-desktop)",
					strokeWidth: 2,
				}}
				bind:context
				labels={reveal.current === 1 ? { offset: 12 } : false}
				data={chartData}
				x="month"
				axis="x"
				padding={{ left: 12, right: 12, top: 20, bottom: 30 }}
				yDomain={[0, 320]}
				yNice={false}
				grid={{ yTicks: Chart.gridTicks }}
				xScale={scalePoint()}
				series={[
					{
						key: "desktop",
						label: "Desktop",
						color: chartConfig.desktop.color,
					},
				]}
				props={{
					spline: { draw: Chart.lineDraw(), curve: curveNatural, strokeWidth: 2 },
					highlight: {
						points: {
							motion: "none",
							r: 6,
						},
					},
					xAxis: {
						tickLabelProps: { dy: 15.5, style: "fill: #666" },
						format: (month) => month.slice(0, 3),
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip indicator="line" />
				{/snippet}
			</LineChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col items-start gap-2 text-sm">
		<div class="flex gap-2 leading-none font-medium">
			Trending up by 5.2% this month <TrendingUpIcon class="h-4 w-4" />
		</div>
		<div class="leading-none text-muted-foreground">
			Showing total visitors for the last 6 months
		</div>
	</Card.Footer>
</Card.Root>
