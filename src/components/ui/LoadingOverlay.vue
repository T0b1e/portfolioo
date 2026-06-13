<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const overlayRef = ref<HTMLElement | null>(null)

function setFlashlight(x: number, y: number) {
  const el = overlayRef.value
  if (!el) return
  el.style.setProperty('--mx', `${x}px`)
  el.style.setProperty('--my', `${y}px`)
}

function onMouseMove(e: MouseEvent) { setFlashlight(e.clientX, e.clientY) }
function onTouchMove(e: TouchEvent) {
  const t = e.touches[0]
  if (t) setFlashlight(t.clientX, t.clientY)
}

onMounted(() => {
  setFlashlight(window.innerWidth / 2, window.innerHeight / 2)

  // fade in each time the overlay is mounted (smooth when toggling back to dark)
  gsap.from(overlayRef.value, { opacity: 0, duration: 0.5, ease: 'power2.out' })

  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('touchmove', onTouchMove, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('touchmove', onTouchMove)
})
</script>

<template>
  <div ref="overlayRef" class="loading-overlay" />
</template>

<style scoped>
.loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.96);
  pointer-events: none;
  overflow: hidden;
  mask-image: radial-gradient(circle 100px at var(--mx, 50%) var(--my, 50%),
      transparent 0%,
      rgba(0, 0, 0, 0.55) 55%,
      rgba(0, 0, 0, 0.92) 75%,
      black 100%);
  -webkit-mask-image: radial-gradient(circle 100px at var(--mx, 50%) var(--my, 50%),
      transparent 0%,
      rgba(0, 0, 0, 0.55) 55%,
      rgba(0, 0, 0, 0.92) 75%,
      black 100%);
}
</style>
