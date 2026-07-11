<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { cardBg, type Project } from '../../data/projects'

const props = defineProps<{
  projects: Project[]
}>()

const wrapRef = ref<HTMLElement | null>(null)
const activeIndex = ref(0)
const rotation = ref(0) // eased/animated version of activeIndex, drives the 3D transform
const isDragging = ref(false)

const count = computed(() => props.projects.length)

const STEP = 130 // vertical distance (px) between two neighbouring cards
const DEPTH = 260 // how far cards recede into the screen as they move away from center

function goTo(index: number) {
  if (count.value === 0) return
  const next = ((index % count.value) + count.value) % count.value
  activeIndex.value = next
  gsap.to(rotation, {
    value: next,
    duration: 0.7,
    ease: 'power3.out',
  })
}

function next() {
  goTo(activeIndex.value + 1)
}
function prev() {
  goTo(activeIndex.value - 1)
}

// Shortest-path angular offset of card `i` from the current rotation, wrapped around the deck
function offsetFor(i: number) {
  const n = count.value
  let diff = i - rotation.value
  diff = ((diff % n) + n) % n
  if (diff > n / 2) diff -= n
  return diff
}

function cardStyle(i: number) {
  const offset = offsetFor(i)
  const abs = Math.abs(offset)
  const translateY = offset * STEP
  const translateZ = -abs * DEPTH
  const rotateX = offset * -18
  const scale = Math.max(1 - abs * 0.16, 0.4)
  const opacity = abs > 4 ? 0 : Math.max(1 - abs * 0.22, 0)
  const zIndex = 100 - Math.round(abs * 10)
  return {
    transform: `translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg) scale(${scale})`,
    opacity: String(opacity),
    zIndex: String(zIndex),
    pointerEvents: abs < 0.5 ? ('auto' as const) : ('none' as const),
  }
}

// --- Interaction: wheel, drag, keyboard ---
let wheelAccum = 0
let wheelLock = false
function onWheel(e: WheelEvent) {
  e.preventDefault()
  wheelAccum += e.deltaY
  if (wheelLock) return
  const threshold = 40
  if (Math.abs(wheelAccum) > threshold) {
    wheelAccum > 0 ? next() : prev()
    wheelAccum = 0
    wheelLock = true
    setTimeout(() => (wheelLock = false), 550)
  }
}

let dragStartY = 0
let dragStartRotation = 0
function onPointerDown(e: PointerEvent) {
  isDragging.value = true
  dragStartY = e.clientY
  dragStartRotation = rotation.value
  gsap.killTweensOf(rotation)
  ;(e.target as HTMLElement).setPointerCapture?.(e.pointerId)
}
function onPointerMove(e: PointerEvent) {
  if (!isDragging.value) return
  const delta = (e.clientY - dragStartY) / STEP
  rotation.value = dragStartRotation - delta
}
function onPointerUp() {
  if (!isDragging.value) return
  isDragging.value = false
  goTo(Math.round(rotation.value))
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next()
  else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') prev()
}

// --- Autoplay ---
let autoplayId: ReturnType<typeof setInterval> | null = null
function startAutoplay() {
  stopAutoplay()
  autoplayId = setInterval(() => {
    if (!isDragging.value) next()
  }, 3800)
}
function stopAutoplay() {
  if (autoplayId) {
    clearInterval(autoplayId)
    autoplayId = null
  }
}

onMounted(() => {
  startAutoplay()
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  stopAutoplay()
  gsap.killTweensOf(rotation)
  window.removeEventListener('keydown', onKeydown)
})

function projectLink(p: Project) {
  return p.liveUrl ?? (p.url ? `https://${p.url}` : p.githubUrl)
}
</script>

<template>
  <div
    ref="wrapRef"
    class="carousel3d-wrap relative select-none"
    @mouseenter="stopAutoplay"
    @mouseleave="startAutoplay"
    @wheel="onWheel"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointerleave="onPointerUp"
  >
    <div class="carousel3d-stage">
      <div class="carousel3d-track">
        <a
          v-for="(project, i) in props.projects"
          :key="project.name"
          :href="projectLink(project)"
          target="_blank"
          rel="noopener"
          data-hover
          class="carousel3d-card group absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto flex overflow-hidden rounded-2xl border border-[#E8E4DC] bg-white shadow-xl shadow-black/5"
          :style="cardStyle(i)"
          :class="Math.round(offsetFor(i)) === 0 ? 'cursor-pointer' : 'cursor-default'"
          @click="(e: MouseEvent) => { if (Math.round(offsetFor(i)) !== 0) { e.preventDefault(); goTo(i) } }"
        >
          <div
            :class="`w-28 flex-shrink-0 bg-gradient-to-br ${cardBg(project.category)} flex items-center justify-center`"
          >
            <span class="text-4xl opacity-30 select-none">{{ project.icon }}</span>
          </div>
          <div class="flex flex-col gap-1.5 p-5 min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-lg leading-none">{{ project.icon }}</span>
              <h3 class="font-bold text-[#1C1C1E] text-base leading-snug truncate">{{ project.name }}</h3>
            </div>
            <span class="text-[11px] font-medium text-[#2563EB]">{{ project.category }} · {{ project.year }}</span>
            <p class="text-sm text-[#6B7280] leading-relaxed line-clamp-2">{{ project.description }}</p>
            <div class="flex flex-wrap gap-1.5 mt-1">
              <span
                v-for="tag in project.tags.slice(0, 3)"
                :key="tag"
                class="text-[10px] font-medium px-2 py-0.5 bg-[#FAFAF8] border border-[#E8E4DC] rounded-full text-[#6B7280]"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </a>
      </div>
    </div>

    <!-- Controls -->
    <div class="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
      <button
        data-hover
        class="w-9 h-9 rounded-full border border-[#E8E4DC] bg-white flex items-center justify-center text-[#6B7280] hover:text-[#2563EB] hover:border-[#2563EB] transition-colors"
        aria-label="Previous project"
        @click="prev"
      >
        <svg viewBox="0 0 16 16" class="w-3.5 h-3.5 fill-current -rotate-90" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
        </svg>
      </button>
      <span class="text-xs text-[#6B7280] tabular-nums">{{ activeIndex + 1 }} / {{ count }}</span>
      <button
        data-hover
        class="w-9 h-9 rounded-full border border-[#E8E4DC] bg-white flex items-center justify-center text-[#6B7280] hover:text-[#2563EB] hover:border-[#2563EB] transition-colors"
        aria-label="Next project"
        @click="next"
      >
        <svg viewBox="0 0 16 16" class="w-3.5 h-3.5 fill-current rotate-90" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
        </svg>
      </button>
    </div>

    <p class="mt-4 text-center text-xs text-[#6B7280]">Scroll, drag, or use ↑↓ to spin the carousel</p>
  </div>
</template>

<style scoped>
.carousel3d-stage {
  perspective: 1400px;
  perspective-origin: 50% 50%;
  height: 480px;
  touch-action: none;
}

.carousel3d-track {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
}

.carousel3d-card {
  width: min(90%, 30rem);
  height: 8.5rem;
  transition: box-shadow 0.3s ease;
  will-change: transform, opacity;
  backface-visibility: hidden;
}

.carousel3d-card:hover {
  box-shadow: 0 20px 40px -12px rgba(37, 99, 235, 0.18);
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@media (max-width: 640px) {
  .carousel3d-stage {
    height: 420px;
  }
  .carousel3d-card {
    height: 9.5rem;
  }
}
</style>
