import { computed } from 'vue'
import { state } from './store.js'
import { topics, topicsOfBook } from './data/index.js'

export function bookProgress(bookId) {
  const list = topicsOfBook(bookId)
  const done = list.filter((t) => state.done[t.id]).length
  return { done, total: list.length, pct: list.length ? (done / list.length) * 100 : 0 }
}
export const nextTopic = computed(() => topics.find((t) => !state.done[t.id]) || null)
export function topicStatus(t) {
  if (state.done[t.id]) return 'done'
  if (state.pos[t.id] > 0) return 'started'
  return 'new'
}
export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
