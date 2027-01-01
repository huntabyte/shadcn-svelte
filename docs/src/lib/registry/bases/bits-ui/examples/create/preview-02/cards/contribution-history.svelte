<script lang="ts">
	import { scaleBand } from "d3-scale";
	import { BarChart } from "layerchart";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Chart from "$lib/registry/bases/bits-ui/ui/chart/index.js";
	import * as Item from "$lib/registry/bases/bits-ui/ui/item/index.js";
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";

	const chartData = [
		{ month: "Dec", amount: 800 },
		{ month: "Jan", amount: 1100 },
		{ month: "Feb", amount: 900 },
		{ month: "Mar", amount: 1300 },
		{ month: "Apr", amount: 750 },
		{ month: "May", amount: 1400 },
	];

	const chartConfig = {
		amount: {
			label: "Contribution",
			color: "var(--chart-2)",
		},
	} satisfies Chart.ChartConfig;
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Contribution History</Card.Title>
		<Card.Description>Last 6 months of activity</Card.Description>
		<Card.Action>
			<Badge variant="secondary">+12% vs last month</Badge>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Chart.Container config={chartConfig} class="h-[200px] w-full">
			<BarChart
				data={chartData}
				x="month"
				xScale={scaleBand().padding(0.25)}
				axis="x"
				rule={false}
				series={[
					{
						key: "amount",
						label: chartConfig.amount.label,
						color: chartConfig.amount.color,
					},
				]}
				props={{
					bars: { stroke: "none", rounded: "top" },
					xAxis: { tickLength: 0 },
				}}
			>
				{#snippet tooltip()}
					<Chart.Tooltip hideLabel class="min-w-40" />
				{/snippet}
			</BarChart>
		</Chart.Container>
	</Card.Content>
	<Card.Footer class="flex-col gap-4">
		<div class="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
			<Item.Root variant="muted" class="flex-col items-stretch">
				<Item.Content class="gap-1">
					<Item.Description
						class="text-xs font-medium tracking-wider text-muted-foreground uppercase"
					>
						Upcoming
					</Item.Description>
					<span class="cn-font-heading text-lg font-semibold">May 25, 2024</span>
					<span class="text-sm text-muted-foreground">$1,000 scheduled</span>
				</Item.Content>
			</Item.Root>
			<Item.Root variant="muted" class="flex-col items-stretch">
				<Item.Content class="gap-1">
					<Item.Description
						class="text-xs font-medium tracking-wider text-muted-foreground uppercase"
					>
						Auto-Save Plan
					</Item.Description>
					<span class="cn-font-heading text-lg font-semibold">Accelerated</span>
					<span class="text-sm text-muted-foreground">Recurring weekly</span>
				</Item.Content>
			</Item.Root>
		</div>
		<Button class="w-full">View Full Report</Button>
	</Card.Footer>
</Card.Root>
