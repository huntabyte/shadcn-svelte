<script lang="ts">
	import { curveLinear } from "d3-shape";
	import { AreaChart, Area } from "layerchart";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Chart from "$lib/registry/bases/bits-ui/ui/chart/index.js";
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const chartData = [
		{ month: "January", visitors: 186 },
		{ month: "February", visitors: 305 },
		{ month: "March", visitors: 237 },
		{ month: "April", visitors: 73 },
		{ month: "May", visitors: 209 },
		{ month: "June", visitors: 214 },
	];

	const chartConfig = {
		visitors: {
			label: "Visitors",
			color: "var(--chart-1)",
		},
	} satisfies Chart.ChartConfig;
</script>

<Example title="Analytics Card" class="justify-center">
	<Card.Root class="mx-auto w-full max-w-sm data-[size=sm]:pb-0" size="sm">
		<Card.Header>
			<Card.Title>Analytics</Card.Title>
			<Card.Description>
				418.2K Visitors <Badge>+10%</Badge>
			</Card.Description>
			<Card.Action>
				<Button variant="outline" size="sm">View Analytics</Button>
			</Card.Action>
		</Card.Header>
		<Chart.Container config={chartConfig} class="aspect-[1/0.35]">
			<AreaChart
				data={chartData}
				x="month"
				series={[
					{
						key: "visitors",
						label: "Visitors",
						color: chartConfig.visitors.color,
					},
				]}
				props={{
					xAxis: { format: () => "" },
					yAxis: { format: () => "" },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip indicator="line" hideLabel />
				{/snippet}
				{#snippet marks({ context })}
					{#each context.series.visibleSeries as s (s.key)}
						<Area
							seriesKey={s.key}
							curve={curveLinear}
							fillOpacity={0.4}
							line={{ class: "stroke-1" }}
							{...s.props}
						/>
					{/each}
				{/snippet}
			</AreaChart>
		</Chart.Container>
	</Card.Root>
</Example>
