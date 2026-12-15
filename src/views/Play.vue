<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { questions, topicById } from '../data/index.js'
import { state, recordAnswer, recordTest, weakQuestionIds } from '../store.js'
import { shuffle } from '../progress.js'
import Icon from '../components/Icon.vue'
import QuestionCard from '../components/QuestionCard.vue'

const STOPS = [
  "St. John's", 'Charlottetown', 'Halifax', 'Fredericton', 'Québec City', 'Montreal', 'Ottawa', 'Toronto', 'Niagara Falls', 'Sudbury',
  'Thunder Bay', 'Winnipeg', 'Regina', 'Saskatoon', 'Edmonton', 'Calgary', 'Banff', 'Kelowna', 'Vancouver', 'Victoria'
]
const EXAM_SECONDS = 30 * 60
const LIGHTNING_SECONDS = 60
const PASS = 15

const phase = ref('menu') // menu | play | results
const mode = ref('exam') // exam | lightning | weak
const feedback = ref(state.settings.instantFeedback)
const set = ref([])
const i = ref(0)
const answers = ref([])
const points = ref(0)
const streak = ref(0)
const bestStreak = ref(0)
const flash = ref(null)
const secondsLeft = ref(0)
const startedAt = ref(0)
let timer = null

const weakIds = computed(() => weakQuestionIds())
const examHistory = computed(() => state.tests.filter((t) => t.mode === 'exam'))
const bestExam = computed(() => examHistory.value.reduce((m, t) => Math.max(m, t.score), 0))
const bestLightning = computed(() => state.tests.filter((t) => t.mode === 'lightning').reduce((m, t) => Math.max(m, t.score), 0))

const prep = (q) => ({ ...q, shuffled: shuffle(q.options) })

// 20 questions from across the whole guide (like the real test).
function examSet() {
  return shuffle(questions).slice(0, Math.min(20, questions.length))
}

function start(m) {
  mode.value = m
  state.settings.instantFeedback = feedback.value
  if (m === 'exam') set.value = examSet().map(prep)
  else if (m === 'lightning') set.value = shuffle(questions).map(prep)
  else {
    const ids = new Set(weakIds.value)
    set.value = shuffle(questions.filter((q) => ids.has(q.id))).slice(0, 20).map(prep)
  }
  i.value = 0
  answers.value = []
  points.value = 0
  streak.value = 0
  bestStreak.value = 0
  flash.value = null
  startedAt.value = Date.now()
  secondsLeft.value = m === 'lightning' ? LIGHTNING_SECONDS : EXAM_SECONDS
  phase.value = 'play'
  clearInterval(timer)
  if (m !== 'weak') {
    timer = setInterval(() => {
      secondsLeft.value--
      if (secondsLeft.value <= 0) finish()
    }, 1000)
  }
}

function onAnswered(correct, choice) {
  const q = set.value[i.value]
  recordAnswer(q.id, correct)
  answers.value.push({ q, correct, choice })
  if (correct) {
    streak.value++
    bestStreak.value = Math.max(bestStreak.value, streak.value)
    points.value += 10 + (streak.value >= 3 ? 5 : 0)
  } else streak.value = 0
  flash.value = correct ? 'right' : 'wrong'
}

function onNext() {
  flash.value = null
  const limit = mode.value === 'lightning' ? set.value.length : set.value.length
  if (i.value < limit - 1) i.value++
  else finish()
}

function finish() {
  if (phase.value !== 'play') return
  clearInterval(timer)
  phase.value = 'results'
  recordTest({
    mode: mode.value,
    score: score.value,
    total: mode.value === 'lightning' ? answers.value.length : set.value.length,
    points: points.value,
    seconds: Math.round((Date.now() - startedAt.value) / 1000),
    passed: mode.value === 'exam' ? score.value >= PASS : null
  })
}

function quit() {
  clearInterval(timer)
  phase.value = 'menu'
}
onUnmounted(() => clearInterval(timer))

const score = computed(() => answers.value.filter((a) => a.correct).length)
const missed = computed(() => answers.value.filter((a) => !a.correct))
const clock = computed(() => {
  const s = Math.max(0, secondsLeft.value)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
})
const stopState = (n) => {
  const a = answers.value[n]
  if (a) return a.correct ? 'right' : 'wrong'
  return n === answers.value.length ? 'here' : 'ahead'
}
const currentStop = computed(() => STOPS[Math.min(answers.value.length, STOPS.length - 1)])
const passed = computed(() => score.value >= PASS)
const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
const modeName = { exam: 'Cross-Canada journey', lightning: 'Lightning round', weak: 'Weak spots' }
</script>

<template>
  
  <!-- MENU -->
  <template v-if="phase === 'menu'">
    <h1>Practice test</h1>
    <p class="page-intro">Pick a game. Questions come from all eight books of the guide. Missed questions come back in "Weak spots".</p>

    <div class="grid modes">
      <div class="card">
        <span class="tag tag-red">Like the real test</span>
        <h2>Cross-Canada journey</h2>
        <p class="grow">
          Travel from St. John's to Victoria. Each of the 20 questions takes you to the next city. You have 30 minutes, and you need
          {{ PASS }} correct to pass. Earn maple leaves for right answers, with bonus leaves for a streak of 3 or more.
        </p>
        <label class="check">
          <input v-model="feedback" type="checkbox" />
          Show the right answer after each question
        </label>
        <p class="small muted">Best score: {{ bestExam }}/20</p>
        <button class="btn btn-primary" @click="start('exam')">Start the journey</button>
      </div>
      <div class="card">
        <span class="tag">60 seconds</span>
        <h2>Lightning round</h2>
        <p class="grow">Answer as many questions as you can in one minute. Quick and fun for a study break.</p>
        <p class="small muted">Best: {{ bestLightning }} correct</p>
        <button class="btn btn-primary" @click="start('lightning')">Start the lightning round</button>
      </div>
      <div class="card">
        <span class="tag">Review</span>
        <h2>Weak spots</h2>
        <p class="grow">Up to 20 questions you have missed before, with no timer. Get them right to clear them.</p>
        <p class="small muted">{{ weakIds.length }} question(s) to review</p>
        <button class="btn btn-primary" :disabled="!weakIds.length" @click="start('weak')">Review weak spots</button>
      </div>
    </div>

    <template v-if="state.tests.length">
      <h2>Recent games</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Date</th><th>Game</th><th>Score</th><th>Maple leaves</th><th>Result</th></tr>
          </thead>
          <tbody>
            <tr v-for="(t, k) in state.tests.slice(0, 10)" :key="k">
              <td>{{ fmt(t.date) }}</td>
              <td>{{ modeName[t.mode] }}</td>
              <td>{{ t.score }}/{{ t.total }}</td>
              <td>{{ t.points }}</td>
              <td>
                <span v-if="t.passed === true" class="tag tag-success">Pass</span>
                <span v-else-if="t.passed === false" class="tag">Not yet</span>
                <span v-else>-</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </template>

  <!-- PLAY -->
  <template v-else-if="phase === 'play'">
    <h1 class="visually-hidden">{{ modeName[mode] }}</h1>
    <div class="hud" role="group" aria-label="Game status">
      <div>
        <span class="hud-label">Score</span>
        <span class="hud-val">{{ score }}<template v-if="mode !== 'lightning'">/{{ set.length }}</template></span>
      </div>
      <div>
        <span class="hud-label">Maple leaves</span>
        <span class="hud-val leafval"><Icon name="leaf" :size="20" /> {{ points }}</span>
      </div>
      <div>
        <span class="hud-label">Streak</span>
        <span class="hud-val" :class="{ hot: streak >= 3 }">{{ streak }}<span v-if="streak >= 3" class="small"> +5</span></span>
      </div>
      <div v-if="mode !== 'weak'">
        <span class="hud-label">Time</span>
        <span class="hud-val" :class="{ low: secondsLeft <= (mode === 'lightning' ? 10 : 120) }" role="timer">{{ clock }}</span>
      </div>
      <button class="btn quit" @click="quit">Quit</button>
    </div>

    <div v-if="mode === 'exam'" class="route" aria-hidden="true">
      <svg viewBox="0 0 400 36" preserveAspectRatio="none" class="track">
        <line x1="10" y1="18" x2="390" y2="18" stroke="#dcdee1" stroke-width="3" />
        <line x1="10" y1="18" :x2="10 + (380 / 19) * Math.min(answers.length, 19)" y2="18" stroke="#26374a" stroke-width="3" />
      </svg>
      <ol class="stops">
        <li v-for="(s, n) in STOPS" :key="s" :class="stopState(n)" :title="s"></li>
      </ol>
      <p class="small muted next-stop">
        <span v-if="answers.length < 20">Next stop: <strong>{{ currentStop }}</strong></span>
      </p>
    </div>
    <p v-if="mode === 'exam'" class="visually-hidden" aria-live="polite">Next stop: {{ currentStop }}</p>

    <div class="play" :class="flash ? 'flash-' + flash : ''">
      <QuestionCard
        :question="set[i]"
        :number="i + 1"
        :total="mode === 'lightning' ? set.length : set.length"
        :feedback="mode === 'lightning' ? false : mode === 'weak' ? true : feedback"
        @answered="onAnswered"
        @next="onNext"
      />
    </div>
  </template>

  <!-- RESULTS -->
  <template v-else>
    <h1>{{ modeName[mode] }}: results</h1>
    <div
      class="alert"
      :class="mode === 'exam' ? (passed ? 'alert-success' : 'alert-warning') : 'alert'"
      role="status"
    >
      <h2 v-if="mode === 'exam'">
        {{ passed ? 'You passed! Welcome to Victoria.' : 'Not this time.' }} You scored {{ score }} out of {{ set.length }}.
      </h2>
      <h2 v-else-if="mode === 'lightning'">{{ score }} correct out of {{ answers.length }} in 60 seconds</h2>
      <h2 v-else>You cleared {{ score }} of {{ set.length }} weak spots</h2>
      <p>
        {{ points }} maple leaves · best streak {{ bestStreak }}
        <template v-if="mode === 'exam'"> · you need {{ PASS }} to pass</template>
      </p>
    </div>

    <template v-if="missed.length">
      <h2>Review what you missed</h2>
      <ol class="review">
        <li v-for="m in missed" :key="m.q.id">
          <strong>{{ m.q.q }}</strong>
          <div class="small">
            Your answer: <span class="no">{{ m.choice }}</span><br />
            Correct answer: <span class="ok">{{ m.q.answer }}</span><br />
            {{ m.q.explain }}
            <RouterLink :to="`/story/${m.q.topic}`">Re-watch the story: {{ topicById[m.q.topic]?.title }}</RouterLink>
          </div>
        </li>
      </ol>
    </template>
    <p v-else-if="answers.length" class="alert alert-success">A perfect round. Nothing to review!</p>

    <div class="btn-row">
      <button class="btn btn-primary" @click="start(mode)">Play again</button>
      <button class="btn" @click="phase = 'menu'">Choose another game</button>
    </div>
  </template>
</template>

<style scoped>
.modes .card h2 {
  font-size: 1.3rem;
}
.check {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.95rem;
}
.check input {
  width: 20px;
  height: 20px;
}
.hud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  align-items: center;
  border: 1px solid var(--border);
  background: var(--bg-soft);
  padding: 0.7rem 1rem;
  margin: 1.2rem 0 1rem;
  border-radius: var(--radius);
}
.hud > div {
  display: flex;
  flex-direction: column;
}
.hud-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--muted);
  letter-spacing: 0.04em;
}
.hud-val {
  font-weight: 900;
  font-size: 1.3rem;
}
.leafval {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}
.leafval svg {
  color: var(--red);
}
.hot {
  color: var(--red);
}
.low {
  color: var(--danger);
}
.quit {
  margin-left: auto;
  min-height: 36px;
  padding: 0.3rem 0.8rem;
}
.route {
  position: relative;
  margin: 0 0 1.2rem;
}
.track {
  width: 100%;
  height: 36px;
  display: block;
}
.stops {
  list-style: none;
  margin: 0;
  padding: 0 calc(10 / 400 * 100%);
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 36px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.stops li {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fff;
  border: 2px solid var(--border-dark);
  margin: 0 -7px;
}
.stops li.right {
  background: var(--navy);
  border-color: var(--navy);
}
.stops li.wrong {
  background: #fff;
  border-color: var(--danger);
}
.stops li.here {
  width: 20px;
  height: 20px;
  margin: 0 -10px;
  background: var(--red);
  border-color: var(--red);
}
.next-stop {
  margin: 0.3rem 0 0;
  text-align: center;
}
.play {
  max-width: 760px;
  border-left: 5px solid transparent;
  padding-left: 1rem;
  transition: border-color 0.2s;
}
.flash-right {
  border-left-color: var(--success);
}
.flash-wrong {
  border-left-color: var(--danger);
}
.review li {
  margin-bottom: 1rem;
}
.ok {
  color: var(--success);
  font-weight: 700;
}
.no {
  color: var(--danger);
  font-weight: 700;
}
@media (max-width: 520px) {
  .hud {
    gap: 0.4rem 1rem;
  }
  .hud-val {
    font-size: 1.1rem;
  }
  .stops li {
    width: 10px;
    height: 10px;
    margin: 0 -5px;
  }
  .stops li.here {
    width: 16px;
    height: 16px;
    margin: 0 -8px;
  }
  .play {
    padding-left: 0.6rem;
  }
}
</style>
