<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { BarChart, Bars } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData = [
		{ month: "January", visitors: 186 },
		{ month: "February", visitors: 205 },
		{ month: "March", visitors: -207 },
		{ month: "April", visitors: 173 },
		{ month: "May", visitors: -209 },
		{ month: "June", visitors: 214 },
	];

	const chartConfig = {
		visitors: { label: "Visitors" },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Bar Chart - Negative</Card.Title>
		<Card.Description>January - June 2024</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				padding={{ top: 5, bottom: 5, left: 5, right: 5 }}
				grid={{ yTicks: Chart.gridTicks }}
				labels={{
					offset: 5,
					value: (d) => d.month,
					fill: (d) => {
						if (d.visitors > 0) {
							return "var(--chart-1)";
						} else if (d.visitors < 0) {
							return "var(--chart-2)";
						}
					},
				}}
				data={chartData}
				xScale={scaleBand().paddingInner(0.2).paddingOuter(0.1)}
				x="month"
				y="visitors"
				yNice={4}
				yBaseline={0}
				cRange={["var(--chart-1)", "var(--chart-2)"]}
				c={(d) => (d.visitors > 0 ? "var(--chart-1)" : "var(--chart-2)")}
				axis={false}
				props={{
					bars: { stroke: "none", radius: 0, motion: Chart.defaultBarMotion },
					highlight: { area: { fill: "none" } },
					xAxis: {
						tickLabelProps: { dy: 17.5, style: "fill: #666" },
						format: (d) => d.slice(0, 3),
					},
				}}
			>
				{#snippet marks({ context })}
					<Bars
						initialY={context.yScale(0)}
						radius={0}
						stroke="none"
						motion={Chart.defaultBarMotion}
					/>
				{/snippet}
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel hideIndicator nameKey="visitors" />
				{/snippet}
			</BarChart>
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
