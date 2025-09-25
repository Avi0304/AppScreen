<script lang="ts">
	import LoginForm from "$lib/components/login-form.svelte";
	import ShieldIcon from "@lucide/svelte/icons/shield";
    import type { PageData } from "./$types";

	export let form: PageData
</script>

<div
	class="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10"
>
	<div class="flex w-full max-w-sm flex-col gap-6">
		<a href="/" class="flex items-center gap-2 self-center font-medium">
			<div
				class="bg-blue-600 text-white flex size-6 items-center justify-center rounded-md"
			>
				<ShieldIcon class="size-4" />
			</div>
			Admin Panel
		</a>
		<LoginForm form={form} />
	</div>
</div>
