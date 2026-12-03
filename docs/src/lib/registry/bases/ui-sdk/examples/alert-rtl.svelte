<script lang="ts">
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as Alert from "$lib/registry/bases/ui-sdk/ui/alert/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<div class="grid w-full max-w-md items-start gap-4">
		<Alert.Root>
			<CircleCheckIcon />
			<Alert.Title>تم الدفع بنجاح</Alert.Title>
			<Alert.Description>
				عُولجت دفعتك بقيمة ٢٩٫٩٩ دولارًا. أُرسل الإيصال إلى بريدك الإلكتروني.
			</Alert.Description>
		</Alert.Root>
		<Alert.Root>
			<InfoIcon />
			<Alert.Title>ميزة جديدة متاحة</Alert.Title>
			<Alert.Description>أضفنا دعم الوضع الداكن. يمكنك تفعيله من إعدادات الحساب.</Alert.Description>
		</Alert.Root>
	</div>
</div>
