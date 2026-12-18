<script setup>
import { computed, ref, watch } from 'vue'
import { imgUrl, imgPage, media } from '../data/media.js'
import { questionById, AUDIO_BASE } from '../data/index.js'
import { recordAnswer } from '../store.js'
import { shuffle } from '../progress.js'

const props = defineProps({ slide: { type: Object, required: true }, active: Boolean })
const emit = defineEmits(['interact', 'answered'])

const s = computed(() => props.slide)
const pic = computed(() => s.value.img && imgUrl(s.value.img, 900))
const credit = computed(() => s.value.img && media[s.value.img])
const imgFailed = ref(false)
watch(s, () => (imgFailed.value = false))

// Quiz slides
const quiz = computed(() => (s.value.type === 'quiz' ? questionById[s.value.q] : null))
const opts = ref([])
const picked = ref(null)
watch(
  quiz,
  (q) => {
    picked.value = null
    opts.value = q ? shuffle(q.options) : []
  },
  { immediate: true }
)
function choose(o) {
  if (picked.value) return
  picked.value = o
  recordAnswer(quiz.value.id, o === quiz.value.answer)
  emit('answered', o === quiz.value.answer)
}

// Size the big text from its longest word, so it always fits the screen width
const bigChars = (t) => Math.max(4, ...String(t).split(/\s+/).map((w) => w.length))
</script>

<template>
  <div class="slide" :class="['t-' + s.type, s.tone ? 'tone-' + s.tone : '', pic && !imgFailed ? 'has-img' : '']">
    <!-- COVER -->
    <template v-if="s.type === 'cover'">
      <div class="cover-img">
        <img v-if="pic && !imgFailed" :src="pic" alt="" @error="imgFailed = true" />
      </div>
      <div class="cover-text">
        <p class="kicker">{{ s.kicker }}</p>
        <h2 class="cover-title">{{ s.title }}</h2>
        <p v-if="s.subtitle" class="cover-sub">{{ s.subtitle }}</p>
        <p class="hint">Tap the right side to continue</p>
      </div>
    </template>

    <!-- IMAGE (picture on top, sentence below) and TEXT with an image -->
    <template v-else-if="s.type === 'image' || (s.type === 'text' && pic)">
      <div class="media">
        <img v-if="pic && !imgFailed" :src="pic" :alt="s.alt || ''" @error="imgFailed = true" />
      </div>
      <div class="caption-panel">
        <p v-if="s.tag" class="tag-pill">{{ s.tag }}</p>
        <p class="sentence">{{ s.text }}</p>
      </div>
    </template>

    <!-- TEXT -->
    <template v-else-if="s.type === 'text'">
      <div class="center">
        <p v-if="s.tag" class="tag-pill">{{ s.tag }}</p>
        <p class="sentence big-sentence">{{ s.text }}</p>
      </div>
    </template>

    <!-- BIG NUMBER / WORD -->
    <template v-else-if="s.type === 'big'">
      <div class="center">
        <p class="bignum" :style="{ '--chars': bigChars(s.big) }">{{ s.big }}</p>
        <p class="sentence">{{ s.text }}</p>
      </div>
    </template>

    <!-- QUOTE -->
    <template v-else-if="s.type === 'quote'">
      <div class="center">
        <span class="qmark" aria-hidden="true">“</span>
        <blockquote class="sentence">{{ s.text }}</blockquote>
        <p class="by">{{ s.by }}</p>
      </div>
    </template>

    <!-- LIST (infographic tiles) -->
    <template v-else-if="s.type === 'list'">
      <div class="center">
        <h3 class="list-title">{{ s.title }}</h3>
        <ol class="tiles">
          <li v-for="(it, i) in s.items" :key="i">
            <span v-if="it.k" class="tile-k">{{ it.k }}</span>
            <span class="tile-t">{{ it.t }}</span>
          </li>
        </ol>
      </div>
    </template>

    <!-- REMEMBER -->
    <template v-else-if="s.type === 'remember'">
      <div class="center">
        <p class="kicker">Remember for the test</p>
        <ul class="remember">
          <li v-for="(r, i) in s.items" :key="i">
            <span class="tick" aria-hidden="true">✓</span>
            <span>{{ r }}</span>
          </li>
        </ul>
      </div>
    </template>

    <!-- VIDEO -->
    <template v-else-if="s.type === 'video'">
      <div class="center">
        <p class="sentence">{{ s.text }}</p>
        <div class="video" data-interactive @pointerdown.stop>
          <iframe v-if="active" :src="s.src" title="Video" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen @load="emit('interact')"></iframe>
        </div>
              </div>
    </template>

    <!-- AUDIO -->
    <template v-else-if="s.type === 'audio'">
      <div class="center">
        <p class="kicker">Listen</p>
        <p class="sentence">{{ s.text }}</p>
        <audio data-interactive controls preload="none" :src="AUDIO_BASE + s.file" @play="emit('interact')" @pointerdown.stop></audio>
        <p class="small">Official Discover Canada audio, read for IRCC.</p>
      </div>
    </template>

    <!-- QUIZ -->
    <template v-else-if="s.type === 'quiz' && quiz">
      <div class="center">
        <p class="kicker">Quick check</p>
        <p class="sentence q">{{ quiz.q }}</p>
        <div class="opts" data-interactive>
          <button
            v-for="o in opts"
            :key="o"
            class="opt"
            :class="{ right: picked && o === quiz.answer, wrong: picked === o && o !== quiz.answer }"
            :disabled="!!picked"
            @pointerdown.stop
            @click.stop="choose(o)"
          >
            {{ o }}
          </button>
        </div>
        <p v-if="picked" class="fb" role="status">
          <strong>{{ picked === quiz.answer ? 'Correct!' : 'Not quite.' }}</strong> {{ quiz.explain }}
        </p>
      </div>
    </template>

    <p v-if="credit && pic && !imgFailed" class="credit" data-interactive>
      <a :href="imgPage(s.img)" target="_blank" rel="noopener" @pointerdown.stop @click.stop>Photo: {{ credit.artist }} · {{ credit.license }}</a>
    </p>
  </div>
</template>

<style scoped>
.slide {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: var(--text);
  overflow: hidden;
}
.center {
  container-type: inline-size;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 5.5rem 1.6rem 5rem;
  overflow-y: auto;
}
.tone-navy,
.t-quote {
  background: var(--navy);
  color: #fff;
}
.tone-red {
  background: var(--red);
  color: #fff;
}
.tone-light,
.t-remember {
  background: var(--bg-blue);
}
.sentence {
  font-size: 1.45rem;
  line-height: 1.4;
  font-weight: 700;
  margin: 0;
}
.big-sentence {
  font-size: 1.85rem;
  line-height: 1.3;
}
.tag-pill {
  align-self: flex-start;
  font-size: 0.75rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.6rem;
  border-radius: 3px;
  background: var(--navy);
  color: #fff;
  margin: 0 0 0.9rem;
}
.tone-navy .tag-pill,
.tone-red .tag-pill {
  background: #fff;
  color: var(--navy);
}
.kicker {
  font-size: 0.78rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--red);
  margin: 0 0 0.6rem;
}
.hint {
  font-size: 0.8rem;
  opacity: 0.7;
  margin: 1.2rem 0 0;
}

/* cover */
.cover-img {
  flex: 1 1 58%;
  background: var(--navy-2);
  min-height: 0;
}
.cover-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.cover-text {
  background: var(--navy);
  color: #fff;
  padding: 1.4rem 1.6rem 2.4rem;
  border-top: 6px solid var(--red);
}
.cover-title {
  color: #fff;
  font-size: 2.1rem;
  font-weight: 900;
  line-height: 1.1;
  margin: 0;
}
.cover-sub {
  margin: 0.6rem 0 0;
  font-size: 1.05rem;
}

/* image slides */
.media {
  flex: 1 1 60%;
  min-height: 0;
  background: var(--navy-2);
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.caption-panel {
  padding: 1.3rem 1.6rem 2.6rem;
  background: #fff;
  color: var(--text);
  border-top: 6px solid var(--red);
}
.tone-navy .caption-panel {
  background: var(--navy);
  color: #fff;
}
.tone-red .caption-panel {
  background: var(--red);
  color: #fff;
  border-top-color: var(--navy);
}

/* big */
.bignum {
  /* ~0.6em per character in Lato Black: fill the width, between 1.6rem and 5.5rem */
  font-size: clamp(1.6rem, calc(150cqi / var(--chars, 4)), 5.5rem);
  overflow-wrap: anywhere;
  font-weight: 900;
  color: var(--red);
  line-height: 1;
  margin: 0 0 1rem;
  letter-spacing: -0.02em;
}

/* quote */
.qmark {
  font-size: 5rem;
  line-height: 0.6;
  color: var(--red);
  font-weight: 900;
  height: 2.2rem;
}
blockquote {
  margin: 0;
  font-weight: 400;
  font-style: italic;
}
.by {
  margin: 1rem 0 0;
  font-weight: 700;
  font-size: 0.9rem;
  opacity: 0.85;
}

/* list tiles */
.list-title {
  font-size: 1.4rem;
  margin: 0 0 1rem;
  font-weight: 900;
}
.tiles {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.6rem;
}
.tiles li {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
  border: 1px solid var(--border);
  border-left: 5px solid var(--red);
  border-radius: var(--radius);
  padding: 0.65rem 0.8rem;
  font-weight: 700;
  font-size: 1.02rem;
  line-height: 1.3;
}
.tile-k {
  color: var(--navy);
  font-size: 1.25rem;
  font-weight: 900;
  line-height: 1.15;
  overflow-wrap: anywhere;
}
.tone-navy .tile-k,
.tone-red .tile-k {
  color: inherit;
}

/* remember */
.remember {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.8rem;
}
.remember li {
  display: flex;
  gap: 0.7rem;
  font-size: 1.08rem;
  font-weight: 700;
  line-height: 1.35;
}
.tick {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--success);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
}

/* video & audio */
.video {
  margin-top: 1.2rem;
  aspect-ratio: 16 / 9;
  background: #000;
  position: relative;
  z-index: 3;
}
.video iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
audio {
  margin-top: 1.2rem;
  width: 100%;
  position: relative;
  z-index: 3;
}

/* quiz */
.q {
  font-size: 1.3rem;
  margin-bottom: 1rem;
}
.opts {
  display: grid;
  gap: 0.55rem;
  position: relative;
  z-index: 3;
}
.opt {
  font: inherit;
  font-weight: 700;
  text-align: left;
  padding: 0.8rem 0.9rem;
  border: 2px solid var(--border-dark);
  border-radius: var(--radius);
  background: #fff;
  color: var(--text);
  cursor: pointer;
  min-height: 50px;
}
.opt:hover:not([disabled]) {
  border-color: var(--navy);
  background: var(--bg-blue);
}
.opt[disabled] {
  cursor: default;
}
.opt.right {
  border-color: var(--success);
  background: var(--success-bg);
}
.opt.wrong {
  border-color: var(--danger);
  background: var(--danger-bg);
}
.fb {
  margin: 0.9rem 0 0;
}

.credit {
  position: absolute;
  right: 0.6rem;
  bottom: 0.5rem;
  margin: 0;
  font-size: 0.65rem;
  z-index: 3;
  max-width: 80%;
  text-align: right;
}
.credit a {
  color: inherit;
  opacity: 0.7;
}
.t-cover .credit,
.tone-navy .credit,
.tone-red .credit {
  color: #fff;
}
</style>
