<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import timeline from '../data/timeline.js'
import { topicById } from '../data/index.js'

const years = timeline
const n = years.length
const label = (y) => y.label || String(y.year)

// Century and half-century marks on the scrubber, placed at the first year on or after each mark
const marks = computed(() =>
  [1000, 1500, 1600, 1700, 1800, 1850, 1900, 1950, 2000]
    .map((m) => ({ m, i: years.findIndex((y) => y.year >= m) }))
    .filter((x) => x.i >= 0)
    // drop a mark that would sit too close to the one before it
    .reduce((out, x) => (out.length && x.i - out[out.length - 1].i < n / 15 ? out : [...out, x]), [])
)

// ---------- Which year is on screen ----------
const current = ref(0)
const dragging = ref(false)
const track = ref(null)
const topOffset = () => (document.querySelector('.appbar')?.getBoundingClientRect().bottom || 0) + 12

function updateCurrent() {
  if (dragging.value) return
  const blocks = document.querySelectorAll('.tl-year')
  const off = topOffset() + 8
  let idx = 0
  blocks.forEach((b, i) => {
    if (b.getBoundingClientRect().top <= off) idx = i
  })
  current.value = idx
}
let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    updateCurrent()
  })
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  updateCurrent()
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

function jumpTo(i) {
  const el = document.getElementById('y-' + years[i].year)
  if (!el) return
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - topOffset(), behavior: 'instant' })
  current.value = i
}

// ---------- Scrubber (drag up and down to pick a year) ----------
function indexAt(clientY) {
  const r = track.value.getBoundingClientRect()
  const f = Math.min(1, Math.max(0, (clientY - r.top) / r.height))
  return Math.round(f * (n - 1))
}
function onDown(e) {
  dragging.value = true
  e.currentTarget.setPointerCapture(e.pointerId)
  jumpTo(indexAt(e.clientY))
}
function onMove(e) {
  if (!dragging.value) return
  const i = indexAt(e.clientY)
  if (i !== current.value) jumpTo(i)
}
function onUp() {
  dragging.value = false
}
function onKey(e) {
  const step = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 }[e.key]
  if (e.key === 'Home') jumpTo(0)
  else if (e.key === 'End') jumpTo(n - 1)
  else if (step) jumpTo(Math.min(n - 1, Math.max(0, current.value + step)))
  else return
  e.preventDefault()
}
const pos = (i) => (n > 1 ? (i / (n - 1)) * 100 : 0) + '%'
</script>

<template>
  <div class="tl-page">
    <h1>Timeline</h1>
    <p class="page-intro">Key years in Canada's story, from the guide. Names in red are the people to remember. Drag the bar on the right to jump to a year.</p>

    <ol class="tl">
      <li v-for="y in years" :id="`y-${y.year}`" :key="y.year" class="tl-year">
        <h2 class="yr"><span class="dot" aria-hidden="true"></span>{{ label(y) }}</h2>
        <div v-for="(e, k) in y.events" :key="k" class="ev">
          <p v-if="e.people?.length" class="people">
            <span v-for="p in e.people" :key="p" class="person">{{ p }}</span>
          </p>
          <p class="ev-text">{{ e.text }}</p>
          <RouterLink v-if="e.topic && topicById[e.topic]" :to="`/story/${e.topic}`" class="ev-link">Story: {{ topicById[e.topic].title }}</RouterLink>
        </div>
      </li>
    </ol>
  </div>

  <div
    class="scrubber"
    :class="{ dragging }"
    role="slider"
    tabindex="0"
    aria-label="Jump to year"
    :aria-valuemin="years[0].year"
    :aria-valuemax="years[n - 1].year"
    :aria-valuenow="years[current].year"
    :aria-valuetext="label(years[current])"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @keydown="onKey"
  >
    <div ref="track" class="track">
      <span v-for="mk in marks" :key="mk.m" class="mark" :style="{ top: pos(mk.i) }">{{ mk.m }}</span>
      <span class="thumb" :style="{ top: pos(current) }">
        <span class="bubble">{{ label(years[current]) }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.tl-page {
  padding-right: 48px;
}
.tl {
  list-style: none;
  margin: 1.2rem 0 0;
  padding: 0 0 0 1.4rem;
  border-left: 3px solid var(--border);
  max-width: 680px;
}
.tl-year {
  position: relative;
  padding: 0 0 1.6rem;
}
.yr {
  font-size: 1.7rem;
  font-weight: 900;
  color: var(--navy);
  margin: 0 0 0.5rem;
  line-height: 1.1;
}
.dot {
  position: absolute;
  left: calc(-1.4rem - 9px);
  top: 0.45rem;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: var(--red);
  border: 3px solid #fff;
  box-shadow: 0 0 0 1px var(--red);
}
.ev {
  border: 1px solid var(--border);
  border-left: 5px solid var(--navy);
  border-radius: var(--radius);
  padding: 0.7rem 0.9rem;
  margin-bottom: 0.6rem;
  background: #fff;
}
.people {
  margin: 0 0 0.3rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem 0.9rem;
}
.person {
  color: var(--red);
  font-weight: 900;
  font-size: 1.2rem;
  line-height: 1.25;
}
.ev-text {
  margin: 0;
  line-height: 1.45;
}
.ev-link {
  display: inline-block;
  margin-top: 0.4rem;
  font-size: 0.85rem;
  font-weight: 700;
}

/* scrubber */
.scrubber {
  position: fixed;
  right: max(4px, calc((100vw - 1140px) / 2));
  top: 92px;
  bottom: 24px;
  width: 44px;
  z-index: 15;
  touch-action: none;
  cursor: ns-resize;
  user-select: none;
  -webkit-user-select: none;
}
.scrubber:focus-visible {
  outline: 3px solid var(--focus);
  border-radius: 22px;
}
.track {
  position: absolute;
  top: 14px;
  bottom: 14px;
  right: 20px;
  width: 3px;
  background: var(--border);
  border-radius: 2px;
}
.mark {
  position: absolute;
  right: 8px;
  transform: translateY(-50%);
  font-size: 0.62rem;
  font-weight: 700;
  color: var(--muted);
  opacity: 0;
  transition: opacity 0.15s;
  white-space: nowrap;
  pointer-events: none;
}
.thumb {
  position: absolute;
  left: 50%;
  width: 22px;
  height: 34px;
  transform: translate(-50%, -50%);
  border-radius: 11px;
  background: var(--navy);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
}
.bubble {
  position: absolute;
  right: 52px;
  top: 50%;
  transform: translateY(-50%);
  background: var(--navy);
  color: #fff;
  font-weight: 900;
  font-size: 0.85rem;
  padding: 0.25rem 0.6rem;
  border-radius: 14px;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.15s;
  pointer-events: none;
}
.scrubber:hover .mark,
.dragging .mark {
  opacity: 1;
}
.scrubber:hover .bubble,
.dragging .bubble,
.scrubber:focus-visible .bubble {
  opacity: 1;
}
.dragging .bubble {
  font-size: 1.1rem;
  padding: 0.35rem 0.8rem;
  background: var(--red);
}
@media (max-width: 760px) {
  .scrubber {
    top: 70px;
    bottom: calc(74px + env(safe-area-inset-bottom));
  }
  .yr {
    font-size: 1.5rem;
  }
}
</style>
