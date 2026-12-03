<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import FolderCodeIcon from "@tabler/icons-svelte/icons/folder-code";
	import * as Empty from "$lib/registry/bases/ui-sdk/ui/empty/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<FolderCodeIcon />
			</Empty.Media>
			<Empty.Title>لا توجد مشاريع بعد</Empty.Title>
			<Empty.Description>لم تنشئ أي مشاريع بعد. أنشئ مشروعك الأول للبدء.</Empty.Description>
		</Empty.Header>
		<Empty.Content class="flex-row justify-center gap-2">
			<Button>إنشاء مشروع</Button>
			<Button variant="outline">استيراد مشروع</Button>
		</Empty.Content>
		<Button variant="link" href="##" class="text-muted-foreground" size="sm">
			معرفة المزيد <ArrowUpRightIcon class="rtl:scale-x-[-1]" />
		</Button>
	</Empty.Root>
</div>
