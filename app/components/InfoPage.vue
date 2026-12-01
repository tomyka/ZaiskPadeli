<template>
  <article class="mx-auto max-w-3xl px-4 pb-12 pt-6 sm:px-6 sm:pt-10">
    <a href="/" class="inline-flex min-h-[44px] items-center text-sm font-semibold text-ball-text hover:underline">&larr; Į pradžią</a>
    <h1 class="mt-1 font-display text-4xl font-bold uppercase tracking-wide text-ink">{{ title }}</h1>
    <div class="info-prose mt-4 space-y-4 text-[15px] leading-relaxed text-gray-600">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<style scoped>
.info-prose :deep(h2) { @apply mt-8 text-lg font-semibold text-ink; }
.info-prose :deep(ul) { @apply list-disc space-y-1 pl-5; }
.info-prose :deep(a) { @apply font-semibold text-ball-text underline; }
</style>
