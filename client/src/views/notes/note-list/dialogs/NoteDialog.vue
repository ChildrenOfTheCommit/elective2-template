<script setup lang="ts">
import type {Note} from '@/types/note'

const show = defineModel<boolean>()

const note = defineModel<Note>('note', {
	required: true
})

defineProps<{
	isEdit: boolean
}>()

const emit = defineEmits<{
	(e: 'save'): void
}>()
</script>

<template>
	<div
			v-if="show"
			class="fixed inset-0 bg-black/40 flex justify-center items-center">
		<div class="bg-white rounded-xl p-6 w-112.5">
			<h2 class="text-2xl font-bold mb-6">
				{{ isEdit ? 'Edit Note' : 'Add Note' }}
			</h2>
			<div class="space-y-4">
				<div>
					<label class="font-semibold">
						Title
					</label>
					<input
							v-model="note.title"
							class="border rounded w-full p-2 mt-1" />
				</div>
				<div>
					<label class="font-semibold">Content</label>
					<textarea
							rows="5"
							v-model="note.content"
							class="border rounded w-full p-2 mt-1" />
				</div>
			</div>

			<div class="flex justify-end gap-3 mt-6">
				<button
						@click="show=false"
						class="border px-4 py-2 rounded">
					Cancel
				</button>
				<button
						@click="$emit('save')"
						class="bg-blue-600 text-white px-4 py-2 rounded">
					Save
				</button>
			</div>
		</div>
	</div>
</template>