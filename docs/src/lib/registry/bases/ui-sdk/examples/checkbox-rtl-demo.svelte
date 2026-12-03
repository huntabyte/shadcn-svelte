<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Field.Group class="max-w-sm">
		<Field.Field orientation="horizontal">
			<Checkbox id="terms-checkbox-rtl" name="terms-checkbox" />
			<Label for="terms-checkbox-rtl">قبول الشروط والأحكام</Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<Checkbox id="terms-checkbox-2-rtl" name="terms-checkbox-2" checked />
			<Field.Content>
				<Field.Label for="terms-checkbox-2-rtl">قبول الشروط والأحكام</Field.Label>
				<Field.Description>بتحديد هذا المربع، فإنك توافق على الشروط.</Field.Description>
			</Field.Content>
		</Field.Field>
		<Field.Field orientation="horizontal" data-disabled>
			<Checkbox id="toggle-checkbox-rtl" name="toggle-checkbox" disabled />
			<Field.Label for="toggle-checkbox-rtl">تفعيل الإشعارات</Field.Label>
		</Field.Field>
		<Field.Label>
			<Field.Field orientation="horizontal">
				<Checkbox id="toggle-checkbox-2-rtl" name="toggle-checkbox-2" />
				<Field.Content>
					<Field.Title>تفعيل الإشعارات</Field.Title>
					<Field.Description>يمكنك تفعيل الإشعارات أو إيقافها في أي وقت.</Field.Description>
				</Field.Content>
			</Field.Field>
		</Field.Label>
	</Field.Group>
</div>
