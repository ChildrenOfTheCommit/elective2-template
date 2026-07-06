import {createRouter, createWebHistory} from 'vue-router'
import NoteListIndex from '@/views/notes/note-list/NoteListIndex.vue'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'note-list',
			component: NoteListIndex
		}
	]
})

export default router
