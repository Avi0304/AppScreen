<script lang="ts">
	import { Button } from "$lib/components/ui/button/index.js";
	import * as Card from "$lib/components/ui/card/index.js";
	import { Label } from "$lib/components/ui/label/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import { cn } from "$lib/utils.js";
    import { enhance } from "$app/forms";

	let { class: className, form, ...restProps } = $props();

	const id = $props.id();

</script>

<div class={cn("flex flex-col gap-6", className)} {...restProps}>
	<Card.Root>
		<Card.Header class="text-center">
			<Card.Title class="text-xl">Admin Login</Card.Title>
			<Card.Description class="font-semibold"
				>Access your Admin Login</Card.Description
			>
		</Card.Header>
		<Card.Content>
			<form method="POST">
				<div class="grid gap-6">
					<div class="grid gap-3">
						<Label for="email-{id}">Email</Label>
						<Input
							id="email-{id}"
							name="email"
							type="email"
							placeholder="Enter your Email"
							required
						/>
					</div>
					<div class="grid gap-3">
						<div class="flex items-center">
							<Label for="password-{id}">Password</Label>
							<a
								href="##"
								class="ml-auto text-sm underline-offset-4 text-blue-600 hover:underline"
							>
								Forgot your password?
							</a>
						</div>
						<Input id="password-{id}" type="password" name="password" placeholder="Enter your password" required />
					</div>
					<Button
						type="submit"
						class="w-full bg-blue-600 hover:bg-blue-700 hover:cursor-pointer"
						>Sign In</Button
					>

					{#if form?.error}
						<p class="text-red-500 text-sm">{form.error}</p>
					{/if}
					{#if form?.success}
						<p class="text-green-600 text-sm">{form.success}</p>
					{/if}
				</div>
			</form>
		</Card.Content>
	</Card.Root>
	<div class="text-center text-xs text-primary space-y-1">
		<p>
			By signing in, you agree to our{" "}
			<button
				class="text-blue-600 hover:text-blue-600/80 hover:cursor-pointer underline underline-offset-4"
			>
				Terms of Service
			</button>{" "}
			and{" "}
			<button
				class="text-blue-600 hover:text-blue-600/80 hover:cursor-pointer underline underline-offset-4"
			>
				Privacy Policy
			</button>
		</p>
	</div>
</div>
