<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			title: "Log in to your account",
			description: "Enter your email to log in.",
			create: "Create an account",
			email: "Email address",
			password: "Password",
			forgot: "Forgot your password?",
			login: "Log in",
			google: "Log in with Google",
		},
		ar: {
			title: "تسجيل الدخول إلى حسابك",
			description: "أدخل بريدك الإلكتروني لتسجيل الدخول.",
			create: "إنشاء حساب",
			email: "البريد الإلكتروني",
			password: "كلمة المرور",
			forgot: "هل نسيت كلمة المرور؟",
			login: "تسجيل الدخول",
			google: "تسجيل الدخول باستخدام Google",
		},
		he: {
			title: "כניסה לחשבון",
			description: "הזינו את כתובת הדוא״ל כדי להיכנס.",
			create: "יצירת חשבון",
			email: "כתובת דוא״ל",
			password: "סיסמה",
			forgot: "שכחתם את הסיסמה?",
			login: "כניסה",
			google: "כניסה באמצעות Google",
		},
	};
	const t = $derived(translations[locale()]);

	const id = $props.id();
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Card.Root class="w-full max-w-sm">
		<Card.Header>
			<Card.Title>{t.title}</Card.Title>
			<Card.Description>{t.description}</Card.Description>
			<Card.Action>
				<Button variant="link">{t.create}</Button>
			</Card.Action>
		</Card.Header>
		<Card.Content>
			<form id={`login-${id}`} onsubmit={(event) => event.preventDefault()}>
				<div class="flex flex-col gap-6">
					<div class="grid gap-2">
						<Label for={`email-${id}`}>{t.email}</Label>
						<Input id={`email-${id}`} type="email" placeholder="m@example.com" required />
					</div>
					<div class="grid gap-2">
						<div class="flex items-center">
							<Label for={`password-${id}`}>{t.password}</Label>
							<a href="##" class="ms-auto inline-block text-sm underline-offset-4 hover:underline">
								{t.forgot}
							</a>
						</div>
						<Input id={`password-${id}`} type="password" required />
					</div>
				</div>
			</form>
		</Card.Content>
		<Card.Footer class="flex-col gap-2">
			<Button type="submit" form={`login-${id}`} class="w-full">{t.login}</Button>
			<Button type="button" variant="outline" class="w-full">{t.google}</Button>
		</Card.Footer>
	</Card.Root>
</div>
