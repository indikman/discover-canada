<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { books, bookById, questionsOfBook } from '../data/index.js'
import { imgUrl } from '../data/media.js'
import { state } from '../store.js'
import { bookProgress, nextTopic, topicStatus } from '../progress.js'
import ProgressBar from '../components/ProgressBar.vue'

const route = useRoute()
const router = useRouter()

// The book on screen: from the address (?book=), else the book you are up to.
const bookId = ref(bookById[route.query.book] ? route.query.book : nextTopic.value?.bookId || books[0].id)
watch(
  () => route.query.book,
  (b) => {
    if (bookById[b]) bookId.value = b
  }
)
// Keep the chosen book visible in the shelf
function showActive() {
  nextTick(() => document.querySelector('.shelf-book.active')?.scrollIntoView({ block: 'nearest', inline: 'center' }))
}
onMounted(showActive)
watch(bookId, showActive)
function pick(id) {
  bookId.value = id
  router.replace({ query: { book: id } })
}
const book = computed(() => bookById[bookId.value])
const prog = computed(() => bookProgress(book.value.id))
const nextInBook = computed(() => {
  for (const c of book.value.chapters) for (const t of c.topics) if (!state.done[t.id]) return { ...t, chapterTitle: c.title }
  return null
})
const nextBook = computed(() => books[books.indexOf(book.value) + 1])
const slideCount = (t) => t.slides.length
const startedLabel = computed(() => (nextInBook.value && state.pos[nextInBook.value.id] > 0 ? 'Continue' : 'Up next'))
const bookDone = (b) => bookProgress(b.id).done === bookProgress(b.id).total
</script>

<template>
  <nav class="shelf" aria-label="Books">
    <button
      v-for="b in books"
      :key="b.id"
      class="shelf-book"
      :class="{ active: b.id === book.id, complete: bookDone(b) }"
      :aria-current="b.id === book.id ? 'true' : undefined"
      @click="pick(b.id)"
    >
      <span class="shelf-num">{{ bookDone(b) ? '✓' : b.number }}</span>
      <span class="shelf-title">{{ b.title }}</span>
      <span class="shelf-bar" aria-hidden="true"><span :style="{ width: bookProgress(b.id).pct + '%' }"></span></span>
    </button>
  </nav>

  <section class="book-head">
    <p class="eyebrow">Book {{ book.number }} of {{ books.length }}</p>
    <h1>{{ book.title }}</h1>
    <p class="page-intro">{{ book.subtitle }}</p>
    <ProgressBar :value="prog.pct" :label="`${book.title} progress`" />
    <p class="small muted">{{ prog.done }} of {{ prog.total }} stories finished</p>
  </section>

  <RouterLink v-if="nextInBook" :to="`/story/${nextInBook.id}`" class="next-card">
    <img :src="imgUrl(nextInBook.cover, 400)" alt="" loading="lazy" />
    <span class="next-body">
      <span class="eyebrow">{{ startedLabel }}</span>
      <strong>{{ nextInBook.title }}</strong>
      <span class="small muted">{{ nextInBook.chapterTitle }} · {{ slideCount(nextInBook) }} slides</span>
    </span>
    <span class="next-go" aria-hidden="true">▶</span>
  </RouterLink>
  <div v-else class="alert alert-success">
    <p>
      <strong>You finished every story in this book.</strong> Test yourself in the
      <RouterLink :to="`/quiz?book=${book.id}`">quiz</RouterLink><template v-if="nextBook">, or go on to <a href="#" @click.prevent="pick(nextBook.id)">{{ nextBook.title }}</a></template>.
    </p>
  </div>

  <section v-for="(c, ci) in book.chapters" :key="c.id" class="chapter" :aria-labelledby="`ch-${c.id}`">
    <h2 :id="`ch-${c.id}`"><span class="ch-num">{{ ci + 1 }}</span>{{ c.title }}</h2>
    <ul class="rings">
      <li v-for="t in c.topics" :key="t.id">
        <RouterLink :to="`/story/${t.id}`" class="ring-link" :class="topicStatus(t)">
          <span class="ring">
            <img :src="imgUrl(t.cover, 240)" alt="" loading="lazy" />
            <span v-if="topicStatus(t) === 'done'" class="ring-badge" aria-hidden="true">✓</span>
          </span>
          <span class="ring-label">{{ t.short }}</span>
          <span class="visually-hidden">
            {{ t.title }}, {{ topicStatus(t) === 'done' ? 'finished' : topicStatus(t) === 'started' ? 'in progress' : 'not started' }}
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>

  <section class="quiz-cta">
    <h2>Ready to check what you remember?</h2>
    <p>Ten quick questions on "{{ book.title }}", from {{ questionsOfBook(book.id).length }}. Score 80% to pass.</p>
    <RouterLink :to="`/quiz?book=${book.id}`" class="btn btn-primary">Take the quiz</RouterLink>
    <span v-if="state.checks[book.id]" class="small muted">Best so far: {{ state.checks[book.id].best }}%</span>
  </section>
</template>

<style scoped>
.shelf {
  display: flex;
  gap: 0.6rem;
  overflow-x: auto;
  margin: 0.6rem 0 0;
  padding: 0.2rem 0.1rem 0.6rem;
  scrollbar-width: none;
}
.shelf::-webkit-scrollbar {
  display: none;
}
.shelf-book {
  flex: 0 0 auto;
  width: 132px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;
  padding: 0.6rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: #fff;
  color: var(--text);
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.shelf-book:hover {
  background: var(--bg-soft);
}
.shelf-book.active {
  border-color: var(--navy);
  box-shadow: inset 0 0 0 1px var(--navy);
}
.shelf-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--bg-soft);
  border: 1px solid var(--border);
  font-weight: 900;
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.active .shelf-num {
  background: var(--navy);
  border-color: var(--navy);
  color: #fff;
}
.complete .shelf-num {
  background: var(--success);
  border-color: var(--success);
  color: #fff;
}
.shelf-title {
  font-size: 0.85rem;
  font-weight: 700;
  line-height: 1.2;
  min-height: 2.1em;
}
.shelf-bar {
  width: 100%;
  height: 4px;
  background: var(--bg-soft);
  border-radius: 2px;
  overflow: hidden;
}
.shelf-bar span {
  display: block;
  height: 100%;
  background: var(--navy);
}
.book-head h1 {
  margin-top: 0.2rem;
}
.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 0.75rem;
  font-weight: 900;
  color: var(--red);
  margin: 0.8rem 0 0;
}
.next-card {
  display: grid;
  grid-template-columns: 72px 1fr auto;
  gap: 0.9rem;
  align-items: center;
  border: 1px solid var(--border);
  border-left: 5px solid var(--red);
  border-radius: var(--radius);
  padding: 0.7rem 0.9rem;
  margin: 1.2rem 0 0.5rem;
  text-decoration: none;
  color: var(--text);
  background: #fff;
}
.next-card:hover {
  background: var(--bg-soft);
}
.next-card img {
  width: 72px;
  height: 72px;
  object-fit: cover;
  border-radius: var(--radius);
  background: var(--bg-blue);
}
.next-body {
  display: flex;
  flex-direction: column;
}
.next-body .eyebrow {
  margin: 0;
}
.next-body strong {
  font-size: 1.1rem;
}
.next-go {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--navy);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
}
.chapter h2 {
  font-size: 1.15rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 1.8rem 0 0.8rem;
}
.ch-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--navy);
  color: #fff;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.rings {
  list-style: none;
  padding: 0 0 0.4rem;
  margin: 0;
  display: flex;
  gap: 1.1rem;
  overflow-x: auto;
  scrollbar-width: none;
}
.rings::-webkit-scrollbar {
  display: none;
}
.ring-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  text-decoration: none;
  color: var(--text);
  width: 84px;
}
.ring {
  position: relative;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  padding: 3px;
  border: 3px solid var(--red);
  background: #fff;
}
.ring img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  display: block;
  background: var(--bg-blue);
}
.started .ring {
  border-color: var(--navy);
  border-style: dashed;
}
.done .ring {
  border-color: var(--border);
}
.done .ring img {
  opacity: 0.75;
}
.ring-badge {
  position: absolute;
  right: -2px;
  bottom: -2px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--success);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #fff;
}
.ring-label {
  font-size: 0.8rem;
  font-weight: 700;
  text-align: center;
  line-height: 1.2;
}
.ring-link:focus-visible .ring {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}
.quiz-cta {
  margin-top: 2.2rem;
  padding: 1.2rem;
  background: var(--bg-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}
.quiz-cta h2 {
  margin: 0;
  font-size: 1.2rem;
}
.quiz-cta p {
  margin: 0;
}
</style>
