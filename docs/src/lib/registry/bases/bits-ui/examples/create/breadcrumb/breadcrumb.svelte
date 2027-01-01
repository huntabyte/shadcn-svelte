<script lang="ts">
	import BreadcrumbBasic from "./breadcrumb-basic.svelte";
	import BreadcrumbWithDropdown from "./breadcrumb-with-dropdown.svelte";
	import BreadcrumbWithLink from "./breadcrumb-with-link.svelte";
	import ExampleWrapper from "../../../../../../../routes/(app)/(layout)/(create)/components/example-wrapper.svelte";
</script>

<ExampleWrapper>
	<BreadcrumbBasic />
	<BreadcrumbWithDropdown />
	<BreadcrumbWithLink />
</ExampleWrapper>
