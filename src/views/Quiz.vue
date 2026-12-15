<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { books, bookById, questionsOfBook, topicById } from '../data/index.js'
import { state, recordAnswer, recordCheck } from '../store.js'
import { shuffle } from '../progress.js'
import QuestionCard from '../components/QuestionCard.vue'

const route = useRoute()
const COUNT = 10
const bookId = ref(null)
const book = computed(() => bookById[bookId.value])
const phase = ref('intro')
const set = ref([])
const i = ref(0)
const answers = ref([])

function start(id = bookId.value) {
  bookId.value = id
  set.value = shuffle(questionsOfBook(id))
    .slice(0, COUNT)
    .map((q) => ({ ...q, shuffled: shuffle(q.options) }))
  i.value = 0
  answers.value = []
  phase.value = 'play'
}
function onAnswered(correct, choice) {
  const q = set.value[i.value]
  recordAnswer(q.id, correct)
  answers.value.push({ q, correct, choice })
}
function onNext() {
  if (i.value < set.value.length - 1) i.value++
  else {
    phase.value = 'done'
    recordCheck(book.value.id, score.value, set.value.length)
  }
}
const score = computed(() => answers.value.filter((a) => a.correct).length)
const pct = computed(() => Math.round((score.value / set.value.length) * 100))
const missed = computed(() => answers.value.filter((a) => !a.correct))
const checkOf = (id) => state.checks[id]
// Opening /quiz?book=... starts that book's quiz straight away
watch(
  () => route.query.book,
  (b) => {
    if (bookById[b]) start(b)
    else phase.value = 'intro'
  },
  { immediate: true }
)
</script>

<template>
  <template v-if="phase === 'intro'">
    <h1>Quiz</h1>
    <p class="page-intro">Pick a book. You get 10 questions, with the answer and a short explanation after each one.</p>
    <ul class="quiz-list">
      <li v-for="b in books" :key="b.id" class="quiz-row">
        <span class="qnum" :class="{ passed: checkOf(b.id)?.best >= 80 }">{{ checkOf(b.id)?.best >= 80 ? '✓' : b.number }}</span>
        <span class="qbody">
          <strong>{{ b.title }}</strong>
          <span class="small muted">
            {{ questionsOfBook(b.id).length }} questions ·
            <template v-if="checkOf(b.id)">best {{ checkOf(b.id).best }}%</template><template v-else>not taken yet</template>
          </span>
        </span>
        <button class="btn" :class="{ 'btn-primary': !checkOf(b.id) || checkOf(b.id).best < 80 }" @click="start(b.id)">
          {{ checkOf(b.id) ? 'Retry' : 'Start' }}
        </button>
      </li>
    </ul>
  </template>

  <template v-else-if="phase === 'play'">
    <h1 class="visually-hidden">{{ book.title }} quiz</h1>
    <div class="bar quiz-bar" aria-hidden="true"><span :style="{ width: (answers.length / set.length) * 100 + '%' }"></span></div>
    <QuestionCard :question="set[i]" :number="i + 1" :total="set.length" @answered="onAnswered" @next="onNext">
      <template #after>
        <p class="small">
          Review the story: <RouterLink :to="`/story/${set[i].topic}`">{{ topicById[set[i].topic]?.title }}</RouterLink>
        </p>
      </template>
    </QuestionCard>
  </template>

  <template v-else>
    <h1>Your result</h1>
    <div class="alert" :class="pct >= 80 ? 'alert-success' : 'alert-warning'" role="status">
      <h2>{{ score }} out of {{ set.length }} ({{ pct }}%)</h2>
      <p v-if="pct >= 80">Passed! "{{ book.title }}" is marked as passed.</p>
      <p v-else>Nearly there. Re-watch the stories below and try again. You need 80%.</p>
    </div>
    <template v-if="missed.length">
      <h2>Stories to re-watch</h2>
      <ul class="missed">
        <li v-for="m in missed" :key="m.q.id">
          <strong>{{ m.q.q }}</strong><br />
          <span class="small">Answer: {{ m.q.answer }} · <RouterLink :to="`/story/${m.q.topic}`">{{ topicById[m.q.topic]?.title }}</RouterLink></span>
        </li>
      </ul>
    </template>
    <div class="btn-row">
      <button class="btn btn-primary" @click="start()">Try again</button>
      <RouterLink class="btn" to="/quiz" @click="phase = 'intro'">All quizzes</RouterLink>
      <RouterLink class="btn" to="/play">Play the practice test</RouterLink>
    </div>
  </template>
</template>

<style scoped>
.quiz-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0 0;
  max-width: 640px;
}
.quiz-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border);
}
.qnum {
  flex: 0 0 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--navy);
  color: #fff;
  font-weight: 900;
  display: flex;
  align-items: center;
  justify-content: center;
}
.qnum.passed {
  background: var(--success);
}
.qbody {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.quiz-bar {
  margin: 1rem 0;
}
.missed li {
  margin-bottom: 0.8rem;
}
</style>
