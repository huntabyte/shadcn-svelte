<script lang="ts">
	import Archive from "@lucide/svelte/icons/archive";
	import ArrowLeft from "@lucide/svelte/icons/arrow-left";
	import CalendarPlus from "@lucide/svelte/icons/calendar-plus";
	import Clock from "@lucide/svelte/icons/clock";
	import ListFilter from "@lucide/svelte/icons/list-filter";
	import MailCheck from "@lucide/svelte/icons/mail-check";
	import MoreHorizontal from "@lucide/svelte/icons/more-horizontal";
	import Tag from "@lucide/svelte/icons/tag";
	import Trash2 from "@lucide/svelte/icons/trash-2";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let label = $state("personal");
</script>

<div dir="rtl" lang="ar" class="w-full">
	<ButtonGroup.Root>
		<ButtonGroup.Root class="hidden sm:flex">
			<Button variant="outline" size="icon" aria-label="رجوع">
				<ArrowLeft class="rtl:scale-x-[-1]" />
			</Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="outline">أرشفة</Button>
			<Button variant="outline">إبلاغ</Button>
		</ButtonGroup.Root>
		<ButtonGroup.Root>
			<Button variant="outline">تأجيل</Button>
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet render({ props })}
						<Button {...props} variant="outline" size="icon" aria-label="خيارات إضافية">
							<MoreHorizontal />
						</Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" class="w-40">
					<DropdownMenu.Group>
						<DropdownMenu.Item>
							<MailCheck />
							Mark as Read
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<Archive />
							أرشفة
						</DropdownMenu.Item>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item>
							<Clock />
							تأجيل
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<CalendarPlus />
							Add to Calendar
						</DropdownMenu.Item>
						<DropdownMenu.Item>
							<ListFilter />
							Add to List
						</DropdownMenu.Item>
						<DropdownMenu.Sub>
							<DropdownMenu.SubTrigger>
								<Tag />
								Label As...
							</DropdownMenu.SubTrigger>
							<DropdownMenu.SubContent>
								<DropdownMenu.RadioGroup bind:value={label}>
									<DropdownMenu.RadioItem value="personal">شخصي</DropdownMenu.RadioItem>
									<DropdownMenu.RadioItem value="work">العمل</DropdownMenu.RadioItem>
									<DropdownMenu.RadioItem value="other">Other</DropdownMenu.RadioItem>
								</DropdownMenu.RadioGroup>
							</DropdownMenu.SubContent>
						</DropdownMenu.Sub>
					</DropdownMenu.Group>
					<DropdownMenu.Separator />
					<DropdownMenu.Group>
						<DropdownMenu.Item variant="destructive">
							<Trash2 />
							Trash
						</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</ButtonGroup.Root>
	</ButtonGroup.Root>
</div>
