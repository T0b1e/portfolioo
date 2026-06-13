<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { useReveal } from '@/composables/useReveal'

const { isRevealed, toggle } = useReveal()

const cordWrapRef = ref<HTMLElement | null>(null)
const isHovered = ref(false)
let idleTween: gsap.core.Tween | null = null

const hintText = computed(() => isRevealed.value ? 'click to dim' : '↑ pull me up')

function onEnter() {
  isHovered.value = true
  idleTween?.pause()
  gsap.to(cordWrapRef.value, { rotation: 0, duration: 0.3, ease: 'power2.out', transformOrigin: 'top center' })
}

function onLeave() {
  isHovered.value = false
  idleTween?.resume()
}

function onClick() {
  gsap.timeline()
    .to(cordWrapRef.value, { y: 14, duration: 0.1, ease: 'power2.in' })
    .to(cordWrapRef.value, { y: 0, duration: 0.7, ease: 'elastic.out(1, 0.35)' })
  toggle()
}

onMounted(() => {
  idleTween = gsap.to(cordWrapRef.value, {
    rotation: 2.5,
    duration: 2.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    transformOrigin: 'top center',
  })
})

onUnmounted(() => idleTween?.kill())
</script>

<template>
  <div ref="cordWrapRef" class="pull-cord" @mouseenter="onEnter" @mouseleave="onLeave" @click="onClick">
    <!-- Ceiling bracket -->
    <div class="bracket" />

    <!-- String -->
    <div class="string" />

    <!-- Hint -->
    <div class="hint" :class="{ visible: isHovered }">
      <span class="arrow">{{ isRevealed ? '↓' : '↑' }}</span> {{ hintText }}
    </div>
  </div>
</template>

<style scoped>
.pull-cord {
  position: fixed;
  top: 0;
  right: 2.5%;
  transform: translateX(-50%);
  transform-origin: top center;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

@media (max-width: 767px) {
  .pull-cord { display: none; }
}

.bracket {
  width: 22px;
  height: 10px;
  background: rgba(201, 162, 39, 0.75);
  border-radius: 0 0 8px 8px;
  box-shadow: 0 2px 10px rgba(201, 162, 39, 0.5);
}

.string {
  width: 2px;
  height: 130px;
  background: linear-gradient(to bottom, rgba(201, 162, 39, 0.45), rgba(201, 162, 39, 0.92));
  box-shadow: 0 0 8px rgba(201, 162, 39, 0.25);
}

/* ── hint ── */

.hint {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: #1C1C1E;
  background: #ffffff;
  border: 1px solid rgba(201, 162, 39, 0.35);
  border-radius: 20px;
  padding: 5px 12px;
  white-space: nowrap;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(201, 162, 39, 0.1);
  margin-bottom: 8px;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.25s ease, transform 0.25s ease;
  pointer-events: none;
}

.hint.visible {
  opacity: 1;
  transform: translateY(0);
}

.arrow {
  color: #C9A227;
  font-weight: 700;
}

/* ── knob ── */

.knob {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 34px;
  height: 46px;
  border-radius: 7px;
  background: linear-gradient(155deg, #D4AA2E 0%, #A07A10 60%, #7A5A08 100%);
  box-shadow:
    0 4px 16px rgba(201, 162, 39, 0.45),
    0 0 28px rgba(201, 162, 39, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
  user-select: none;
  transition: box-shadow 0.2s, transform 0.2s;
}

.knob.hovered {
  transform: translateY(-4px);
  box-shadow:
    0 8px 24px rgba(201, 162, 39, 0.65),
    0 0 44px rgba(201, 162, 39, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.knob:active {
  transform: translateY(-6px) scale(0.95);
}

.grip {
  display: block;
  width: 18px;
  height: 1.5px;
  background: rgba(255, 255, 255, 0.45);
  border-radius: 1px;
}
</style>
