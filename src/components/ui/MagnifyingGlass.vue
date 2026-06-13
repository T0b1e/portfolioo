<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const ZOOM = 2.5
const LENS_R = 120  // half of the 240px held lens diameter
const SVG_W = 370   // 512 × (120/166) — keeps SVG lens = 240px, center at (120,120)

const state = ref<'resting' | 'held'>('resting')
const isHovered = ref(false)

const glassWrapRef = ref<HTMLElement | null>(null)
const lensRef = ref<HTMLElement | null>(null)
const lensContentRef = ref<HTMLElement | null>(null)

function normalizeClone(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[style]').forEach(el => {
    const s = el.style
    if (s.opacity !== '' && parseFloat(s.opacity) < 0.1) s.opacity = '1'
    if (s.visibility === 'hidden') s.visibility = 'visible'
    if (s.transform) {
      s.transform = s.transform
        .replace(/translateY\([^)]+\)/g, 'translateY(0px)')
        .replace(/translateX\([^)]+\)/g, 'translateX(0px)')
    }
  })
}

let idleTween: gsap.core.Tween | null = null
let rafId: number | null = null
let cloneEl: HTMLElement | null = null
let cursorX = 0
let cursorY = 0

function updateLens() {
  if (state.value !== 'held' || !lensRef.value || !lensContentRef.value) return

  lensRef.value.style.left = `${cursorX - LENS_R}px`
  lensRef.value.style.top = `${cursorY - LENS_R}px`

  const tx = LENS_R - cursorX * ZOOM
  const ty = LENS_R - (cursorY + window.scrollY) * ZOOM
  lensContentRef.value.style.transform = `translate(${tx}px,${ty}px) scale(${ZOOM})`

  rafId = requestAnimationFrame(updateLens)
}

function onMouseMove(e: MouseEvent) {
  cursorX = e.clientX
  cursorY = e.clientY
}

function pickUp() {
  state.value = 'held'
  document.body.classList.add('glass-held')

  const source = document.getElementById('app')
  if (source && lensContentRef.value) {
    cloneEl = source.cloneNode(true) as HTMLElement
    cloneEl.style.cssText = [
      'position:absolute',
      'top:0',
      'left:0',
      `width:${document.documentElement.scrollWidth}px`,
      `height:${document.documentElement.scrollHeight}px`,
      'pointer-events:none',
      'user-select:none',
      'transform-origin:0 0',
    ].join(';')
    normalizeClone(cloneEl)
    lensContentRef.value.appendChild(cloneEl)
  }

  rafId = requestAnimationFrame(updateLens)
}

function putDown() {
  state.value = 'resting'
  document.body.classList.remove('glass-held')
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null }
  cloneEl?.remove()
  cloneEl = null
}

function onClick(e: MouseEvent) {
  e.stopPropagation()
  state.value === 'resting' ? pickUp() : putDown()
}

function onEnter() {
  isHovered.value = true
  idleTween?.pause()
  gsap.to(glassWrapRef.value, { rotation: 45, duration: 0.3, ease: 'power2.out', transformOrigin: 'center center' })
}

function onLeave() {
  isHovered.value = false
  idleTween?.resume()
}

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && state.value === 'held') putDown()
}

onMounted(() => {
  // Idle: sway around base 45deg rotation
  gsap.set(glassWrapRef.value, { rotation: 45 })
  idleTween = gsap.to(glassWrapRef.value, {
    rotation: 53,
    duration: 2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    transformOrigin: 'center center',
  })

  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  idleTween?.kill()
  if (rafId !== null) cancelAnimationFrame(rafId)
  document.body.classList.remove('glass-held')
  window.removeEventListener('mousemove', onMouseMove)
  window.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <!-- Resting glass -->
  <div
    v-show="state === 'resting'"
    class="mag-resting"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @click="onClick"
  >
    <div class="hint" :class="{ visible: isHovered }">
      pick me up
    </div>
    <div ref="glassWrapRef" class="glass-wrap">
      <img src="/img/magnifying-glass-svgrepo-com.svg" class="glass-icon" alt="" draggable="false" />
    </div>
  </div>

  <!-- Held: zoom viewport + SVG frame -->
  <div v-show="state === 'held'" ref="lensRef" class="mag-lens-wrap" @click="onClick">
    <!-- Circular zoom viewport -->
    <div class="lens-circle">
      <div ref="lensContentRef" class="lens-content" />
    </div>

    <!-- SVG frame overlaid; lens interior masked out so zoom shows through -->
    <img
      src="/img/magnifying-glass-svgrepo-com.svg"
      class="lens-frame-img"
      alt=""
      draggable="false"
    />
  </div>
</template>

<style scoped>
/* ── Resting ── */
.mag-resting {
  position: fixed;
  right: 2.5rem;
  bottom: 7rem;
  z-index: 9998;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
}

@media (max-width: 767px) {
  .mag-resting  { display: none; }
  .mag-lens-wrap { display: none; }
}

.glass-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
}

.glass-icon {
  width: 90px;
  height: 90px;
  object-fit: contain;
  user-select: none;
}

/* ── Hint pill ── */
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

:global(.dark) .hint {
  color: #F0EFED;
  background: #1C1C1E;
  border-color: rgba(201, 162, 39, 0.45);
}

/* ── Held lens ── */
.mag-lens-wrap {
  position: fixed;
  /* width/height accommodate lens (180px) + handle extending down-right */
  width: v-bind('`${SVG_W}px`');
  height: v-bind('`${SVG_W}px`');
  z-index: 9998;
  pointer-events: auto;
  cursor: pointer;
}

/* Circular clip window — 240×240, lens center at (120,120) */
.lens-circle {
  position: absolute;
  top: 0;
  left: 0;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  overflow: hidden;
  background: transparent;
}

.lens-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  transform-origin: 0 0;
  pointer-events: none;
  user-select: none;
}

/* SVG frame: full 370px, lens interior masked to transparent */
/* Inner clear radius = 117.6 × (120/166) ≈ 85px */
.lens-frame-img {
  position: absolute;
  top: 0;
  left: 0;
  width: v-bind('`${SVG_W}px`');
  height: v-bind('`${SVG_W}px`');
  pointer-events: none;
  mask-image: radial-gradient(circle at 120px 120px, transparent 84px, black 89px);
  -webkit-mask-image: radial-gradient(circle at 120px 120px, transparent 84px, black 89px);
}
</style>
