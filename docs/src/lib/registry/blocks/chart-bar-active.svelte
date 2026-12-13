<script lang="ts">
	import TrendingUpIcon from "@lucide/svelte/icons/trending-up";
	import { scaleBand } from "d3-scale";
	import { Bar, BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData = [
		{ browser: "chrome", visitors: 187, color: "var(--color-chrome)" },
		{ browser: "safari", visitors: 200, color: "var(--color-safari)" },
		{ browser: "firefox", visitors: 275, color: "var(--color-firefox)" },
		{ browser: "edge", visitors: 173, color: "var(--color-edge)" },
		{ browser: "other", visitors: 90, color: "var(--color-other)" },
	];

	const chartConfig = {
		visitors: { label: "Visitors" },
		chrome: { label: "Chrome", color: "var(--chart-1)" },
		safari: { label: "Safari", color: "var(--chart-2)" },
		firefox: { label: "Firefox", color: "var(--chart-3)" },
		edge: { label: "Edge", color: "var(--chart-4)" },
		other: { label: "Other", color: "var(--chart-5)" },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Bar Chart - Active</Card.Title>
		<Card.Description>January - June 2024</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				padding={{ top: 5, right: 5, bottom: 35, left: 5 }}
				yNice={false}
				yDomain={[0, 280]}
				grid={{ yTicks: Chart.gridTicks }}
				data={chartData}
				x="browser"
				c="color"
				y="visitors"
				cRange={chartData.map((c) => c.color)}
				xScale={scaleBand().paddingInner(0.2).paddingOuter(0.1)}
				axis="x"
				rule={false}
				props={{
					xAxis: {
						tickLabelProps: { dy: 17.5, style: "fill: #666" },
						format: (d) => chartConfig[d as keyof typeof chartConfig].label,
					},
					highlight: { area: { fill: "none" } },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel nameKey="visitors" />
				{/snippet}
				{#snippet marks({ context })}
					{@const s = context.series.visibleSeries[0]}
					{#each chartData as data, i (i)}
						<Bar
							seriesKey={s.key}
							{...s.props}
							{data}
							fill={data.color}
							rounded="all"
							radius={8}
							motion={Chart.defaultBarMotion}
							fillOpacity={i === 2 ? 0.8 : 1}
							stroke={i === 2 ? data.color : "none"}
							strokeWidth={2}
							style="stroke-dasharray: 4"
							stroke-dashoffset={4}
						/>
					{/each}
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
