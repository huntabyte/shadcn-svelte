<script lang="ts">
	import * as NativeSelect from "$lib/registry/bases/ui-sdk/ui/native-select/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<NativeSelect.Root aria-label="الحالة">
		<NativeSelect.Option value="">اختر الحالة</NativeSelect.Option>
		<NativeSelect.Option value="todo">لم يبدأ</NativeSelect.Option>
		<NativeSelect.Option value="in-progress">قيد التنفيذ</NativeSelect.Option>
		<NativeSelect.Option value="done">مكتمل</NativeSelect.Option>
		<NativeSelect.Option value="cancelled">ملغى</NativeSelect.Option>
	</NativeSelect.Root>
</div>
