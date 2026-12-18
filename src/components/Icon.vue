<script setup>
defineProps({ name: String, size: { type: Number, default: 24 } })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name === 'learn'"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /><path d="M8 7h7" /></template>
    <template v-else-if="name === 'timeline'"><path d="M6 3v18" /><circle cx="6" cy="7" r="2" fill="currentColor" /><circle cx="6" cy="17" r="2" fill="currentColor" /><path d="M10 7h10M10 17h7M10 12h5" /></template>
    <template v-else-if="name === 'quiz'"><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" /><path d="M12 17h.01" /></template>
    <template v-else-if="name === 'play'"><path d="M4 21V4" /><path d="M4 4h12l-2 4 2 4H4" /></template>
    <template v-else-if="name === 'me'"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></template>
    <template v-else-if="name === 'close'"><path d="M6 6l12 12M18 6L6 18" /></template>
    <template v-else-if="name === 'pause'"><path d="M8 5v14M16 5v14" /></template>
    <template v-else-if="name === 'resume'"><path d="M7 4l13 8-13 8z" /></template>
    <template v-else-if="name === 'left'"><path d="M15 5l-7 7 7 7" /></template>
    <template v-else-if="name === 'right'"><path d="M9 5l7 7-7 7" /></template>
    <template v-else-if="name === 'check'"><path d="M5 12l5 5 9-10" /></template>
    <template v-else-if="name === 'download'"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></template>
    <template v-else-if="name === 'upload'"><path d="M12 20V9M7 14l5-5 5 5M5 4h14" /></template>
    <template v-else-if="name === 'restart'"><path d="M4 12a8 8 0 1 0 2.3-5.7" /><path d="M4 4v4h4" /></template>
    <template v-else-if="name === 'leaf'"><path fill="currentColor" stroke="none" d="M12 1.5l1.7 3.5 2.5-.8-.9 5 2.6-2.6.8 1.7 2.6-.8-.8 3.4 1.7.8-5 4.2.8 1.7-5-.8V22h-1.6v-5.9l-5 .8.8-1.7-5-4.2 1.7-.8-.8-3.4 2.6.8.8-1.7 2.6 2.6-.9-5 2.5.8z" /></template>
  </svg>
</template>
