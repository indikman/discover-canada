<script setup>
defineProps({ value: { type: Number, default: 0 }, label: { type: String, default: '' } })
</script>

<template>
  <div>
    <div class="bar" role="progressbar" :aria-valuenow="Math.round(value)" aria-valuemin="0" aria-valuemax="100" :aria-label="label || 'Progress'">
      <span :style="{ width: Math.min(100, Math.max(0, value)) + '%' }"></span>
    </div>
  </div>
</template>
