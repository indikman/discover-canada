import { reactive, watch } from 'vue'

const KEY = 'discover-canada:v2'
const APP_ID = 'discover-canada'

function blank() {
  return {
    version: 2,
    pos: {}, // topicId -> last slide index viewed
    done: {}, // topicId -> timestamp when finished
    checks: {}, // bookId -> { best, last, attempts }
    tests: [], // practice game history
    qstats: {}, // questionId -> { right, wrong, last }
    settings: { autoplay: true, instantFeedback: true }
  }
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return blank()
    const s = JSON.parse(raw)
    return { ...blank(), ...s, settings: { ...blank().settings, ...(s.settings || {}) } }
  } catch {
    return blank()
  }
}

export const state = reactive(load())

let t = null
watch(
  state,
  () => {
    clearTimeout(t)
    t = setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(state))
      } catch {
        /* storage unavailable: progress lasts for this visit only */
      }
    }, 150)
  },
  { deep: true }
)

export function setPos(topicId, i) {
  state.pos[topicId] = i
}
export function markDone(topicId) {
  if (!state.done[topicId]) state.done[topicId] = Date.now()
}
export function resetTopic(topicId) {
  delete state.done[topicId]
  delete state.pos[topicId]
}

export function recordAnswer(qid, correct) {
  const s = state.qstats[qid] || { right: 0, wrong: 0 }
  if (correct) s.right++
  else s.wrong++
  s.last = correct ? 1 : 0
  state.qstats[qid] = s
}

export function recordCheck(bookId, score, total) {
  const pct = Math.round((score / total) * 100)
  const c = state.checks[bookId] || { best: 0, attempts: 0 }
  c.attempts++
  c.last = pct
  c.best = Math.max(c.best, pct)
  state.checks[bookId] = c
}

export function recordTest(result) {
  state.tests.unshift({ date: new Date().toISOString(), ...result })
  state.tests = state.tests.slice(0, 50)
}

export function weakQuestionIds() {
  return Object.entries(state.qstats)
    .filter(([, s]) => s.last === 0 || s.wrong > s.right)
    .map(([id]) => id)
}

export function exportSave() {
  const data = { app: APP_ID, exportedAt: new Date().toISOString(), state: JSON.parse(JSON.stringify(state)) }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `discover-canada-progress-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export async function importSave(file) {
  let data
  try {
    data = JSON.parse(await file.text())
  } catch {
    throw new Error('That file is not a valid save file.')
  }
  const s = data && data.app === APP_ID ? data.state : null
  if (!s || typeof s !== 'object' || !s.pos) throw new Error('That file does not look like a Discover Canada save file.')
  replace({ ...blank(), ...s, settings: { ...blank().settings, ...(s.settings || {}) } })
}

export function resetAll() {
  replace(blank())
}

function replace(next) {
  for (const k of Object.keys(state)) delete state[k]
  Object.assign(state, next)
}
