<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const mouseX = ref(0)
const mouseY = ref(0)
const ringX = ref(0)
const ringY = ref(0)
const isVisible = ref(false)
const isHovering = ref(false)

let ringAnimId: number
let currentRingX = 0
let currentRingY = 0

function onMouseMove(e: MouseEvent) {
  mouseX.value = e.clientX
  mouseY.value = e.clientY
  if (!isVisible.value) isVisible.value = true
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function animateRing() {
  currentRingX = lerp(currentRingX, mouseX.value, 0.1)
  currentRingY = lerp(currentRingY, mouseY.value, 0.1)
  ringX.value = currentRingX
  ringY.value = currentRingY
  ringAnimId = requestAnimationFrame(animateRing)
}

function onMouseOver(e: MouseEvent) {
  const target = e.target as HTMLElement
  isHovering.value = !!(
    target.closest('a') ||
    target.closest('button') ||
    target.closest('[data-hover]')
  )
}

function onMouseLeave() {
  isVisible.value = false
}

onMounted(() => {
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseover', onMouseOver)
  document.documentElement.addEventListener('mouseleave', onMouseLeave)
  animateRing()
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('mouseover', onMouseOver)
  document.documentElement.removeEventListener('mouseleave', onMouseLeave)
  cancelAnimationFrame(ringAnimId)
})
</script>

<template>
  <!-- Trailing gold ring — halo effect behind the custom .cur cursor -->
  <div class="cursor-ring transition-all duration-300" :class="{
    'opacity-0': !isVisible,
    '!w-[56px] !h-[56px]': isHovering,
  }" :style="{ left: `${ringX}px`, top: `${ringY}px` }" />
</template>
