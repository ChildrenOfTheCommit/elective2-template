<script setup lang="ts">
import {ref} from 'vue'
import {useRouter} from 'vue-router'

const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isError = ref(false)
const isLoggingIn = ref(false)
const isLoggedIn = ref(false)

const router = useRouter()

const login = async () => {
	isLoggingIn.value = true
	isLoggedIn.value = false

	try {

		await router.push({name: 'note-list'})
	} catch (e) {
		errorMessage.value = 'Login failed. Please try again later.'
		isError.value = true
	} finally {
		isLoggingIn.value = false
	}
}

</script>

<template>
	<section class="h-screen w-screen text-gray-800 flex justify-center items-center">
		<div class="border border-gray-200 rounded-lg shadow shadow-pink-100">
			<form @submit.prevent="login" class="p-6 w-100">
				<h2 class="text-xl text-pink-600 font-semibold">Welcome Back</h2>
				<p class="mb-4 text-sm text-gray-500">Please enter your credentials to continue.</p>
				<div class="flex flex-col mb-3">
					<label class="mb-1">Email:</label>
					<input
							v-model="email"
							type="email"
							class="bg-pink-50 py-2 px-4 rounded focus:outline-none focus:ring-1 focus:ring-pink-500 transition"
							required>
				</div>
				<div class="flex flex-col mb-6">
					<label class="mb-1">Password:</label>
					<input
							v-model="password"
							type="password"
							class="bg-pink-50 py-2 px-4 rounded focus:outline-none focus:ring-1 focus:ring-pink-500 transition"
							required>
				</div>
				<button
						type="submit"
						class="w-full text-pink-50 text-lg bg-pink-500 hover:bg-pink-700 py-2 px-4 rounded cursor-pointer mb-2">
					Login
				</button>
				<p v-if="isError" class="text-red-500 w-full text-center">{{ errorMessage }}</p>
			</form>
		</div>
	</section>
</template>