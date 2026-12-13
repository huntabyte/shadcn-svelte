<script lang="ts">
	import FootprintsIcon from "@lucide/svelte/icons/footprints";
	import WavesIcon from "@lucide/svelte/icons/waves";
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/ui/card/index.js";
	import * as Chart from "$lib/registry/ui/chart/index.js";

	const chartData: Chart.ChartData<"date", "running" | "swimming"> = [
		{ date: "2024-07-15", running: 450, swimming: 300 },
		{ date: "2024-07-16", running: 380, swimming: 420 },
		{ date: "2024-07-17", running: 520, swimming: 120 },
		{ date: "2024-07-18", running: 140, swimming: 550 },
		{ date: "2024-07-19", running: 600, swimming: 350 },
		{ date: "2024-07-20", running: 480, swimming: 400 },
	];

	const chartConfig = {
		running: { label: "Running", color: "var(--chart-1)", icon: FootprintsIcon },
		swimming: { label: "Swimming", color: "var(--chart-2)", icon: WavesIcon },
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Tooltip - Icons</Card.Title>
		<Card.Description>Tooltip with icons.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig}>
			<BarChart
				padding={{ top: 5, right: 5, bottom: 35, left: 5 }}
				yDomain={[0, 1000]}
				data={chartData}
				xScale={scaleBand().paddingInner(0.2).paddingOuter(0.1)}
				x="date"
				axis="x"
				rule={false}
				series={[
					{
						key: "running",
						label: "Running",
						color: chartConfig.running.color,
						props: { rounded: "bottom" },
					},
					{
						key: "swimming",
						label: "Swimming",
						color: chartConfig.swimming.color,
					},
				]}
				seriesLayout="stack"
				grid={false}
				highlight={false}
				props={{
					bars: {
						stroke: "none",
						motion: Chart.defaultBarMotion,
					},
					xAxis: {
						format: (d) =>
							new Date(d).toLocaleDateString("en-US", {
								weekday: "short",
							}),
						tickLabelProps: { dy: 17.5, style: "fill: #666" },
					},
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip defaultIndex={1} hideLabel />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
</Card.Root>
