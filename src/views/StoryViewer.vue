<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { books, bookById, topicById, topicsOfBook } from '../data/index.js'
import { imgUrl } from '../data/media.js'
import { state, setPos, markDone } from '../store.js'
import Slide from '../components/Slide.vue'
import Icon from '../components/Icon.vue'

const props = defineProps({ topicId: String })
const router = useRouter()

const topic = computed(() => topicById[props.topicId])
const siblings = computed(() => (topic.value ? topicsOfBook(topic.value.bookId) : []))
const tIndex = computed(() => siblings.value.findIndex((t) => t.id === props.topicId))
const nextT = computed(() => siblings.value[tIndex.value + 1])
const prevT = computed(() => siblings.value[tIndex.value - 1])
const slides = computed(() => topic.value?.slides || [])
const nextBook = computed(() => (topic.value ? books[books.indexOf(bookById[topic.value.bookId]) + 1] : null))
const nextBookFirst = computed(() => (nextBook.value ? topicsOfBook(nextBook.value.id)[0] : null))

// Resume where you left off, unless the story was finished (then start over)
const i = ref(0)
const finished = ref(false)
function initIndex() {
  const saved = state.pos[props.topicId] || 0
  i.value = state.done[props.topicId] ? 0 : Math.min(saved, slides.value.length - 1)
  finished.value = false
}
initIndex()

const slide = computed(() => slides.value[i.value])

// ---------- Auto-advance timer ----------
const elapsed = ref(0) // ms in current slide
const paused = ref(false)
const holding = ref(false)
const waiting = ref(false) // slides that need the user (quiz, video, audio)
const autoplay = computed(() => state.settings.autoplay)

function durationFor(s) {
  if (!s) return 6000
  const text = [s.text, s.title, s.subtitle, s.big, ...(s.items || []).map((x) => x.t || x)].filter(Boolean).join(' ')
  const words = text.split(/\s+/).length
  return Math.min(16000, Math.max(5000, 2500 + words * 320))
}
const duration = computed(() => durationFor(slide.value))
const needsUser = (s) => ['quiz', 'video', 'audio'].includes(s?.type)

let raf = null
let last = 0
function tick(now) {
  const dt = last ? now - last : 0
  last = now
  if (autoplay.value && !paused.value && !holding.value && !waiting.value && !finished.value && !document.hidden) {
    elapsed.value += dt
    if (elapsed.value >= duration.value) next()
  }
  raf = requestAnimationFrame(tick)
}

watch(
  [i, () => props.topicId],
  () => {
    elapsed.value = 0
    waiting.value = needsUser(slide.value)
    if (topic.value) setPos(topic.value.id, i.value)
    preload()
  },
  { immediate: true }
)

function preload() {
  const n = slides.value[i.value + 1]
  if (n?.img) new Image().src = imgUrl(n.img, 900)
}

// ---------- Navigation ----------
function next() {
  if (i.value < slides.value.length - 1) i.value++
  else completeTopic()
}
function prev() {
  if (i.value > 0) i.value--
  else if (prevT.value) router.replace(`/story/${prevT.value.id}`)
  else elapsed.value = 0
}
function completeTopic() {
  markDone(topic.value.id)
  if (nextT.value) router.replace(`/story/${nextT.value.id}`)
  else finished.value = true
}
function close() {
  router.push(topic.value ? `/?book=${topic.value.bookId}` : '/')
}

// Tap left = back, tap right = forward, press and hold = pause, swipe down = close,
// swipe left/right = next/previous story.
let down = null
let holdTimer = null
function onDown(e) {
  if (e.target.closest('[data-interactive], button, a, audio, iframe')) return
  down = { x: e.clientX, y: e.clientY, t: Date.now() }
  holdTimer = setTimeout(() => (holding.value = true), 220)
}
function onUp(e) {
  clearTimeout(holdTimer)
  if (!down) return
  const dx = e.clientX - down.x
  const dy = e.clientY - down.y
  const wasHold = holding.value
  holding.value = false
  const d = down
  down = null
  if (dy > 90 && Math.abs(dy) > Math.abs(dx)) return close()
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0 && nextT.value) return router.replace(`/story/${nextT.value.id}`)
    if (dx > 0 && prevT.value) return router.replace(`/story/${prevT.value.id}`)
    return
  }
  if (wasHold || Date.now() - d.t > 500) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width
  if (x < 0.3) prev()
  else next()
}
function onCancel() {
  clearTimeout(holdTimer)
  holding.value = false
  down = null
}
function onKey(e) {
  if (e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'Escape') close()
  else if (e.key === ' ') {
    e.preventDefault()
    paused.value = !paused.value
  } else return
}

onMounted(() => {
  raf = requestAnimationFrame(tick)
  window.addEventListener('keydown', onKey)
  document.body.style.overflow = 'hidden'
})
onUnmounted(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})

const segFill = (k) => {
  if (finished.value || k < i.value) return 100
  if (k > i.value) return 0
  if (!autoplay.value || waiting.value) return 0
  return Math.min(100, (elapsed.value / duration.value) * 100)
}
const toggleAuto = () => (state.settings.autoplay = !state.settings.autoplay)
</script>

<template>
  <div v-if="!topic" class="viewer-missing">
    <p>Story not found. <RouterLink to="/">Back to stories</RouterLink></p>
  </div>
  <div v-else class="viewer" role="dialog" aria-modal="true" :aria-label="`Story: ${topic.title}`">
    <button v-if="prevT || i > 0" class="side-arrow left" aria-label="Previous slide" @click="prev"><Icon name="left" :size="28" /></button>

    <div
      class="frame"
      :class="{ held: holding, 'is-paused': paused || holding }"
      @pointerdown="onDown"
      @pointerup="onUp"
      @pointercancel="onCancel"
      @pointerleave="onCancel"
      @contextmenu.prevent
    >
      <!-- progress segments -->
      <div class="top">
        <div class="segs" aria-hidden="true">
          <span v-for="(s, k) in slides" :key="k" class="seg"><span :style="{ width: segFill(k) + '%' }"></span></span>
        </div>
        <div class="head">
          <img class="avatar" :src="imgUrl(topic.cover, 120)" alt="" />
          <div class="who">
            <strong>{{ topic.title }}</strong>
            <span>{{ topic.chapterTitle }} · {{ i + 1 }}/{{ slides.length }}</span>
          </div>
          <button class="icon-btn auto" :aria-pressed="autoplay" :title="autoplay ? 'Auto-play is on' : 'Auto-play is off'" @click.stop="toggleAuto" @pointerdown.stop>
            {{ autoplay ? 'Auto' : 'Manual' }}
          </button>
          <button v-if="autoplay" class="icon-btn" :aria-label="paused ? 'Resume' : 'Pause'" @click.stop="paused = !paused" @pointerdown.stop>
            <Icon :name="paused ? 'resume' : 'pause'" :size="20" />
          </button>
          <button class="icon-btn" aria-label="Close story" @click.stop="close" @pointerdown.stop>
            <Icon name="close" :size="22" />
          </button>
        </div>
      </div>

      <Transition name="fade" mode="out-in">
        <Slide v-if="!finished" :key="topic.id + '-' + i" :slide="slide" :active="true" @interact="waiting = true" @answered="waiting = true" />
        <div v-else key="end" class="endcard">
          <p class="kicker">Book complete</p>
          <h2>You finished "{{ topic.bookTitle }}"</h2>
          <p>All {{ siblings.length }} stories are done. Now see how much you remember.</p>
          <div class="end-actions" data-interactive>
            <RouterLink class="btn btn-light" :to="`/quiz?book=${topic.bookId}`" @pointerdown.stop>Take the quiz</RouterLink>
            <RouterLink v-if="nextBookFirst" class="btn btn-outline" :to="`/story/${nextBookFirst.id}`" @pointerdown.stop>Start "{{ nextBook.title }}"</RouterLink>
            <RouterLink class="btn btn-outline" :to="`/?book=${topic.bookId}`" @pointerdown.stop>Back to stories</RouterLink>
          </div>
        </div>
      </Transition>

      <button v-if="!finished && waiting" class="continue-btn" @click.stop="next" @pointerdown.stop>
        {{ i < slides.length - 1 ? 'Continue' : nextT ? 'Next story' : 'Finish' }} <Icon name="right" :size="18" />
      </button>

      <p class="sr" aria-live="polite">Slide {{ i + 1 }} of {{ slides.length }}</p>
      <div v-if="paused || holding" class="paused-bar" aria-hidden="true">Paused</div>
    </div>

    <button class="side-arrow right" aria-label="Next slide" @click="next"><Icon name="right" :size="28" /></button>
  </div>
</template>

<style scoped>
.viewer {
  position: fixed;
  inset: 0;
  background: #111820;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  z-index: 100;
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}
.frame {
  position: relative;
  width: min(440px, 100vw);
  height: min(900px, 100dvh);
  max-height: 100dvh;
  background: #fff;
  overflow: hidden;
  cursor: pointer;
}
@media (min-width: 600px) {
  .frame {
    height: min(860px, calc(100dvh - 40px));
    border-radius: 10px;
  }
}
@media (max-width: 599px) {
  .frame {
    width: 100vw;
    height: 100dvh;
  }
  .side-arrow {
    display: none !important;
  }
}
.top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 5;
  padding: calc(8px + env(safe-area-inset-top)) 10px 8px;
  background: rgba(17, 24, 32, 0.55);
  color: #fff;
}
.segs {
  display: flex;
  gap: 4px;
}
.seg {
  flex: 1;
  height: 3px;
  background: rgba(255, 255, 255, 0.4);
  border-radius: 2px;
  overflow: hidden;
}
.seg > span {
  display: block;
  height: 100%;
  background: #fff;
}
.head {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 8px;
}
.avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--red);
  background: var(--navy-2);
  flex: none;
}
.who {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}
.who strong {
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.who span {
  font-size: 0.72rem;
  opacity: 0.85;
}
.icon-btn {
  background: none;
  border: 0;
  color: #fff;
  min-width: 38px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 50%;
  font: inherit;
}
.icon-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
.icon-btn.auto {
  font-size: 0.68rem;
  font-weight: 900;
  text-transform: uppercase;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 12px;
  height: 24px;
  padding: 0 0.5rem;
  min-width: 0;
}
.side-arrow {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 0;
  background: #fff;
  color: var(--navy);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.side-arrow:hover {
  background: var(--bg-blue);
}
.continue-btn {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: calc(1.6rem + env(safe-area-inset-bottom));
  z-index: 6;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font: inherit;
  font-weight: 700;
  background: var(--navy);
  color: #fff;
  border: 2px solid #fff;
  border-radius: 24px;
  padding: 0.6rem 1.3rem;
  cursor: pointer;
}
.paused-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 7;
  background: var(--red);
  color: #fff;
  text-align: center;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 0.7rem 1rem calc(0.7rem + env(safe-area-inset-bottom));
  pointer-events: none;
}
.is-paused .continue-btn {
  bottom: calc(3.8rem + env(safe-area-inset-bottom));
}
.endcard {
  position: absolute;
  inset: 0;
  background: var(--navy);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem 1.6rem;
}
.endcard h2 {
  color: #fff;
  font-size: 2rem;
  font-weight: 900;
  margin: 0 0 0.8rem;
}
.kicker {
  font-size: 0.78rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #fff;
  opacity: 0.8;
  margin: 0 0 0.6rem;
}
.end-actions {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 1rem;
}
.btn-light {
  background: #fff;
  color: var(--navy);
  border-color: #fff;
}
.btn-outline {
  background: transparent;
  color: #fff;
  border-color: #fff;
}
.btn-outline:hover {
  background: var(--navy-2);
  color: #fff;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.viewer-missing {
  padding: 2rem;
}
</style>
