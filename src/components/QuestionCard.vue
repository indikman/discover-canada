<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  question: { type: Object, required: true }, // { q, shuffled, answer, explain }
  number: { type: Number, default: 1 },
  total: { type: Number, default: 1 },
  feedback: { type: Boolean, default: true }
})
const emit = defineEmits(['answered', 'next'])
const picked = ref(null)
const heading = ref(null)

watch(
  () => props.question,
  async () => {
    picked.value = null
    await nextTick()
    heading.value?.focus()
  }
)

function choose(o) {
  if (picked.value) return
  picked.value = o
  emit('answered', o === props.question.answer, o)
  if (!props.feedback) setTimeout(() => emit('next'), 250)
}
function onKey(e) {
  const n = Number(e.key)
  if (!picked.value && n >= 1 && n <= props.question.shuffled.length) choose(props.question.shuffled[n - 1])
  else if (picked.value && props.feedback && e.key === 'Enter') emit('next')
}
const letters = ['A', 'B', 'C', 'D']
</script>

<template>
  <div class="qcard" @keydown="onKey">
    <p class="muted small qnum">Question {{ number }} of {{ total }}</p>
    <h2 ref="heading" tabindex="-1" class="qtext">{{ question.q }}</h2>
    <div class="opts" role="group" :aria-label="`Answers for question ${number}`">
      <button
        v-for="(o, i) in question.shuffled"
        :key="o"
        class="opt"
        :class="{
          right: feedback && picked && o === question.answer,
          wrong: feedback && picked === o && o !== question.answer,
          chosen: !feedback && picked === o
        }"
        :disabled="!!picked"
        @click="choose(o)"
      >
        <span class="letter" aria-hidden="true">{{ letters[i] }}</span>
        <span>{{ o }}</span>
      </button>
    </div>
    <div v-if="picked && feedback" class="fb" role="status">
      <p :class="picked === question.answer ? 'ok' : 'no'">
        <strong>{{ picked === question.answer ? 'Correct!' : 'Not quite.' }}</strong>
        <span v-if="picked !== question.answer"> The answer is: {{ question.answer }}.</span>
      </p>
      <p class="small">{{ question.explain }}</p>
      <slot name="after" />
      <button class="btn btn-primary" @click="emit('next')">{{ number < total ? 'Next question' : 'See results' }} <span aria-hidden="true">→</span></button>
    </div>
    <p class="small muted tip">Tip: press 1 to 4 to answer, then Enter to continue.</p>
  </div>
</template>

<style scoped>
.qtext {
  font-size: 1.35rem;
  margin: 0.2rem 0 1rem;
}
.qtext:focus {
  outline: none;
}
.qnum {
  margin: 0;
}
.opts {
  display: grid;
  gap: 0.6rem;
}
.opt {
  font: inherit;
  text-align: left;
  display: flex;
  gap: 0.8rem;
  align-items: center;
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--border-dark);
  border-radius: var(--radius);
  background: #fff;
  cursor: pointer;
  min-height: 52px;
  color: var(--text);
}
.opt:hover:not([disabled]) {
  background: var(--bg-blue);
  border-color: var(--navy);
}
.opt[disabled] {
  cursor: default;
}
.letter {
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid var(--navy);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  color: var(--navy);
  font-size: 0.9rem;
}
.opt.right {
  border-color: var(--success);
  background: var(--success-bg);
  font-weight: 700;
}
.opt.right .letter {
  background: var(--success);
  border-color: var(--success);
  color: #fff;
}
.opt.wrong {
  border-color: var(--danger);
  background: var(--danger-bg);
}
.opt.wrong .letter {
  background: var(--danger);
  border-color: var(--danger);
  color: #fff;
}
.opt.chosen {
  border-color: var(--navy);
  background: var(--bg-blue);
}
.fb {
  margin-top: 1rem;
  border-top: 1px solid var(--border);
  padding-top: 0.8rem;
}
.ok {
  color: var(--success);
}
.no {
  color: var(--danger);
}
.tip {
  margin-top: 1rem;
}
@media (hover: none) {
  .tip {
    display: none;
  }
}
</style>
