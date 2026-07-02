<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// Paths that real visitors never hit — only scanners/script-kiddies probing
// for admin panels, configs, secrets, or known CMS exploits.
const SUSPICIOUS = /(admin|root|login|wp-|wordpress|phpunit|vendor|\.env|\.php|\.git|\.htaccess|config|shell|cgi-bin|phpmyadmin|xmlrpc|backup|setup|console)/i

const isSuspicious = computed(() => SUSPICIOUS.test(route.fullPath))

const gif = computed(() =>
  isSuspicious.value
    ? '/img/Big Dog GIF by MOODMAN.gif'
    : '/img/ok-1032022073.gif',
)

const caption = computed(() => (isSuspicious.value ? 'nice try' : 'not-found'))
</script>

<template>
  <div class="nf-page min-h-screen flex flex-col items-center justify-center gap-6 px-6">
    <img :src="gif" :alt="caption" class="max-w-xs w-full" />
    <p class="text-lg tracking-wide">{{ caption }}</p>
  </div>
</template>

<style scoped>
.nf-page {
  background: #FAFAF8;
  color: #111;
}
html.dark .nf-page {
  background: #0F1117;
  color: #F0EFED;
}
</style>
