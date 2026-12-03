<script lang="ts">
	import ArrowLeftIcon from "@lucide/svelte/icons/arrow-left";
	import Trash2Icon from "@lucide/svelte/icons/trash-2";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Spinner } from "$lib/registry/bases/ui-sdk/ui/spinner/index.js";
</script>

<div dir="rtl" lang="ar" class="flex flex-wrap items-center gap-2">
	<Button variant="outline">زر</Button>
	<Button>متابعة <ArrowLeftIcon /></Button>
	<Button variant="destructive"><Trash2Icon /> حذف</Button>
	<Button variant="outline" disabled><Spinner /> جارٍ التحميل</Button>
</div>
