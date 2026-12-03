<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Card.Root class="w-full max-w-sm">
		<Card.Header>
			<Card.Title>تسجيل الدخول إلى حسابك</Card.Title>
			<Card.Description>أدخل بريدك الإلكتروني لتسجيل الدخول.</Card.Description>
			<Card.Action>
				<Button variant="link">إنشاء حساب</Button>
			</Card.Action>
		</Card.Header>
		<Card.Content>
			<form>
				<div class="flex flex-col gap-6">
					<div class="grid gap-2">
						<Label for="email-rtl">البريد الإلكتروني</Label>
						<Input id="email-rtl" type="email" placeholder="m@example.com" required />
					</div>
					<div class="grid gap-2">
						<div class="flex items-center">
							<Label for="password-rtl">كلمة المرور</Label>
							<a href="##" class="ms-auto inline-block text-sm underline-offset-4 hover:underline">
								هل نسيت كلمة المرور؟
							</a>
						</div>
						<Input id="password-rtl" type="password" required />
					</div>
				</div>
			</form>
		</Card.Content>
		<Card.Footer class="flex-col gap-2">
			<Button type="submit" class="w-full">تسجيل الدخول</Button>
			<Button variant="outline" class="w-full">تسجيل الدخول باستخدام Google</Button>
		</Card.Footer>
	</Card.Root>
</div>
