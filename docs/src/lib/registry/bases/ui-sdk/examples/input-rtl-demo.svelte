<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Field.Field>
		<Field.Label for="input-demo-api-key-rtl">مفتاح واجهة البرمجة</Field.Label>
		<Input id="input-demo-api-key-rtl" type="password" placeholder="sk-..." />
		<Field.Description>يُشفّر مفتاح واجهة البرمجة ويُخزّن بأمان.</Field.Description>
	</Field.Field>
</div>
