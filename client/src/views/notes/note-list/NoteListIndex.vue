<script setup lang="ts">
import {onMounted, ref} from 'vue'
import axiosInstance from '@/axiosInstance'
import NoteDialog from '@/views/notes/note-list/dialogs/NoteDialog.vue'
import type {Note} from '@/types/note'

const notes = ref<Note[]>([])

const showDialog = ref(false)
const isEdit = ref(false)

const selectedId = ref<number | null>(null)

const note = ref<Note>({
	title: '',
	content: ''
})

async function loadNotes() {
	try {
		const response = await axiosInstance.get('notes/')
		notes.value = response.data
	} catch (error) {
		console.error(error)
	}
}

function addNote() {
	isEdit.value = false
	selectedId.value = null

	note.value = {
		title: '',
		content: ''
	}

	showDialog.value = true
}

function editNote(item: any) {
	isEdit.value = true
	selectedId.value = item.id

	note.value = {
		title: item.title,
		content: item.content
	}

	showDialog.value = true
}

async function saveNote() {
	try {
		if (isEdit.value) {
			await axiosInstance.put(
					`notes/${selectedId.value}/update/`,
					note.value
			)
		} else {
			await axiosInstance.post(
					'notes/create/',
					note.value
			)
		}

		showDialog.value = false
		await loadNotes()
	} catch (error) {
		console.error(error)
	}
}

async function deleteNote(id: number) {
	if (!confirm('Delete this note?')) return
	try {
		await axiosInstance.delete(`/notes/${id}/delete/`)
		await loadNotes()
	} catch (error) {
		console.error(error)
	}
}

onMounted(loadNotes)
</script>

<template>
	<section class="max-w-5xl mx-auto p-8">
		<div class="flex justify-between items-center mb-6">
			<h1 class="text-3xl font-bold">Notes</h1>
			<button
					@click="addNote"
					class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2">
				<i class="bx bx-plus"></i>
				Add Note
			</button>
		</div>

		<table class="w-full border">
			<thead class="bg-gray-100">
			<tr>
				<th class="border p-3">ID</th>
				<th class="border p-3">Title</th>
				<th class="border p-3">Content</th>
				<th class="border p-3 w-40">Actions</th>
			</tr>
			</thead>
			<tbody>
			<tr
					v-for="item in notes"
					:key="item.id">
				<td class="border p-3">
					{{ item.id }}
				</td>
				<td class="border p-3">
					{{ item.title }}
				</td>
				<td class="border p-3">
					{{ item.content }}
				</td>
				<td class="border p-3">
					<div class="flex justify-center gap-3">
						<button
								@click="editNote(item)"
								class="text-blue-600 text-xl">
							<i class="bx bx-edit"></i>
						</button>
						<button
								@click="deleteNote(item.id!!)"
								class="text-red-600 text-xl">
							<i class="bx bx-trash"></i>
						</button>
					</div>
				</td>
			</tr>
			</tbody>
		</table>
	</section>

	<NoteDialog
			v-model="showDialog"
			v-model:note="note"
			:is-edit="isEdit"
			@save="saveNote"
	/>
</template>