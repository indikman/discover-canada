<script setup>
import { computed, ref } from 'vue'
import { books, topics, GUIDE_HOME } from '../data/index.js'
import { media, imgPage } from '../data/media.js'
import { state, exportSave, importSave, resetAll } from '../store.js'
import { bookProgress } from '../progress.js'
import ProgressBar from '../components/ProgressBar.vue'
import Icon from '../components/Icon.vue'

const msg = ref(null)
const confirmReset = ref(false)
const answered = computed(() => Object.keys(state.qstats).length)
const correct = computed(() => Object.values(state.qstats).reduce((n, s) => n + s.right, 0))
const total = computed(() => Object.values(state.qstats).reduce((n, s) => n + s.right + s.wrong, 0))
const usedImages = computed(() => {
  const keys = new Set()
  for (const t of topics) for (const s of t.slides) if (s.img) keys.add(s.img)
  for (const t of topics) keys.add(t.cover)
  return [...keys].filter((k) => media[k])
})

async function onFile(e) {
  const f = e.target.files[0]
  if (!f) return
  try {
    await importSave(f)
    msg.value = { type: 'success', text: `Progress loaded from ${f.name}.` }
  } catch (err) {
    msg.value = { type: 'danger', text: err.message }
  }
  e.target.value = ''
}
function doExport() {
  exportSave()
  msg.value = { type: 'success', text: 'Save file downloaded. Keep it somewhere safe, like your email or cloud drive.' }
}
function doReset() {
  resetAll()
  confirmReset.value = false
  msg.value = { type: 'success', text: 'All progress has been cleared.' }
}
</script>

<template>
  <h1>My progress</h1>
  <p class="page-intro">No account needed. Progress saves on this device automatically.</p>

  <div v-if="msg" class="alert" :class="'alert-' + msg.type" role="status"><p>{{ msg.text }}</p></div>

  <div class="stats">
    <div class="stat"><span class="num">{{ topics.filter((t) => state.done[t.id]).length }}/{{ topics.length }}</span><span>stories finished</span></div>
    <div class="stat"><span class="num">{{ total ? Math.round((correct / total) * 100) : 0 }}%</span><span>answers correct</span></div>
    <div class="stat"><span class="num">{{ answered }}</span><span>questions seen</span></div>
    <div class="stat"><span class="num">{{ state.tests.length }}</span><span>practice games</span></div>
  </div>

  <div v-for="b in books" :key="b.id" class="card book">
    <h2>{{ b.title }}</h2>
    <ProgressBar :value="bookProgress(b.id).pct" :label="`${b.title} progress`" />
    <p class="small muted">
      {{ bookProgress(b.id).done }}/{{ bookProgress(b.id).total }} stories · quiz best:
      {{ state.checks[b.id] ? state.checks[b.id].best + '%' : 'not taken' }}
    </p>
  </div>

  <h2>Save file</h2>
  <p>Move your progress to another phone or browser: export a save file here, then import it on the other device.</p>
  <div class="btn-row">
    <button class="btn btn-primary" @click="doExport"><Icon name="download" :size="20" /> Export save file</button>
    <label class="btn" for="import-file"><Icon name="upload" :size="20" /> Import save file</label>
    <input id="import-file" class="visually-hidden" type="file" accept="application/json,.json" @change="onFile" />
  </div>

  <h2>Settings</h2>
  <label class="toggle">
    <input v-model="state.settings.autoplay" type="checkbox" />
    Auto-play stories (slides move on by themselves; press and hold to pause)
  </label>

  <h2>Start over</h2>
  <button v-if="!confirmReset" class="btn" @click="confirmReset = true"><Icon name="restart" :size="20" /> Clear all progress</button>
  <div v-else class="btn-row">
    <button class="btn btn-danger" @click="doReset">Yes, clear everything</button>
    <button class="btn" @click="confirmReset = false">Cancel</button>
  </div>

  <h2>Install on your phone</h2>
  <p>
    Discover Canada works like an app. On iPhone, open it in Safari, tap Share, then "Add to Home Screen". On Android, open it in Chrome and tap
    "Install app" (or the menu, then "Add to Home screen"). It also works offline once installed.
  </p>

  <details class="about">
    <summary>About and credits</summary>
    <p>
      An unofficial study app. Facts come from
      <a :href="GUIDE_HOME">Discover Canada: The Rights and Responsibilities of Citizenship</a> (IRCC). Audio and video stream from canada.ca and YouTube.
      Not affiliated with the Government of Canada.
    </p>
    <p>Images from Wikimedia Commons:</p>
    <ul class="small">
      <li v-for="k in usedImages" :key="k">
        <a :href="imgPage(k)" target="_blank" rel="noopener">{{ media[k].file }}</a> by {{ media[k].artist }}, {{ media[k].license }}
      </li>
    </ul>
    <p class="small">Font: Lato (SIL Open Font License).</p>
  </details>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.6rem;
  margin-bottom: 1rem;
}
.stat {
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 0.8rem;
  display: flex;
  flex-direction: column;
  font-size: 0.85rem;
  color: var(--muted);
}
.num {
  font-size: 1.6rem;
  font-weight: 900;
  color: var(--navy);
}
.book h2 {
  font-size: 1.1rem;
}
.toggle {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
}
.toggle input {
  width: 22px;
  height: 22px;
  flex: none;
  margin-top: 2px;
}
.about {
  margin-top: 2rem;
  border-top: 1px solid var(--border);
  padding-top: 1rem;
}
.about summary {
  font-weight: 700;
  cursor: pointer;
  color: var(--link);
}
.about li {
  margin-bottom: 0.3rem;
  word-break: break-word;
}
</style>
