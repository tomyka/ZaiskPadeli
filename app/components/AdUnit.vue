<template>
  <!-- A manual AdSense unit (#53). Rendered only with a real slot id (NUXT_PUBLIC_ADSENSE_SLOT, the
       numeric id of an ad unit made in AdSense): without one, Auto ads (the script in nuxt.config.ts)
       decide where ads go. Place it only next to real content, never on loading, error or empty screens. -->
  <div v-if="slot" class="my-6 flex justify-center">
    <ins class="adsbygoogle" style="display:block;width:100%"
      :data-ad-client="client" :data-ad-slot="slot"
      data-ad-format="auto" data-full-width-responsive="true"></ins>
  </div>
</template>

<script setup lang="ts">
const { adsenseClient: client, adsenseSlot: slot } = useRuntimeConfig().public

onMounted(() => {
  if (!slot) return
  try {
    const w = window as any
    ;(w.adsbygoogle = w.adsbygoogle || []).push({})
  } catch {}
})
</script>
