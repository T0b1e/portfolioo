<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'

/**
 * SVG stroke-draw signature animation.
 *
 * HOW IT WORKS:
 *   1. stroke-dasharray  = total path length  → makes the whole stroke a single "dash"
 *   2. stroke-dashoffset = total path length  → offsets it so nothing is visible
 *   3. Animate dashoffset → 0               → the stroke "draws" itself in
 *
 * TO USE YOUR OWN SIGNATURE:
 *   Open Figma / Inkscape → draw your signature with the pen tool →
 *   right-click → Copy as SVG → grab the <path d="..."> value and
 *   replace the paths below.
 */

const props = withDefaults(defineProps<{
  color?: string
  strokeWidth?: number
  duration?: number
  delay?: number
  width?: number
  height?: number
}>(), {
  color: '#2563EB',
  strokeWidth: 2.2,
  duration: 2.4,
  delay: 0,
  width: 340,
  height: 100,
})

const svgRef = ref<SVGSVGElement | null>(null)
const paths = ref<SVGPathElement[]>([])

onMounted(() => {
  if (!svgRef.value) return

  paths.value = Array.from(svgRef.value.querySelectorAll('path'))

  // Measure each path and prime it for drawing
  paths.value.forEach(path => {
    const len = path.getTotalLength()
    path.style.strokeDasharray = `${len}`
    path.style.strokeDashoffset = `${len}`
    path.style.fill = 'none'
  })

  // Sequential draw — each path draws in after the previous
  let cursor = props.delay
  paths.value.forEach((path, i) => {
    const len = path.getTotalLength()
    const segDuration = props.duration * (len / 800) // scale by relative length
    const clampedDur = Math.max(0.3, Math.min(segDuration, props.duration))

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: clampedDur,
      delay: cursor,
      ease: 'power2.inOut',
    })
    cursor += clampedDur * 0.85 // slight overlap for flow
  })
})

defineExpose({ paths })
</script>

<template>
  <!--
    This SVG is a stylised "N. Tob" signature drawn as a single-stroke path.
    Each <path> is one pen-down stroke — GSAP animates them in sequence.

    Paths designed in a 340×100 viewBox.
    Replace <path d="..."> with your own signature paths from Figma/Inkscape.
  -->
  <svg ref="svgRef" :width="width" :height="height" :viewBox="`0 0 340 100`" xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true" style="overflow: visible;">
    <!-- ── Stroke 1: "N" left vertical with entry loop ─────────────────── -->
    <path d="M 18,78
         C 12,62 11,45 14,28
         C 16,18 20,14 22,14" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 2: "N" diagonal and right stem ────────────────────────── -->
    <path d="M 22,14
         L 58,78
         L 58,14" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />

    <!-- ── Stroke 3: connecting flourish to dot ──────────────────────────── -->
    <path d="M 58,14
         C 68,12 76,14 80,18" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 4: dot (small circle-like flick) ───────────────────────── -->
    <path d="M 80,28
         C 79,22 82,19 85,22
         C 88,25 85,30 80,28" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 5: "T" crossbar ────────────────────────────────────────── -->
    <path d="M 96,30
         C 106,26 118,25 130,26" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 6: "T" vertical ────────────────────────────────────────── -->
    <path d="M 113,26
         C 113,40 112,58 110,72" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 7: "o" ─────────────────────────────────────────────────── -->
    <path d="M 142,54
         C 142,38 168,38 168,54
         C 168,70 142,70 142,54" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 8: "b" vertical descender ─────────────────────────────── -->
    <path d="M 184,18
         L 184,72" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round" stroke-linejoin="round" />

    <!-- ── Stroke 9: "b" bump ────────────────────────────────────────────── -->
    <path d="M 184,55
         C 184,40 208,40 208,55
         C 208,70 184,70 184,55" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />

    <!-- ── Stroke 10: trailing flourish ─────────────────────────────────── -->
    <path d="M 208,55
         C 220,52 234,58 248,54
         C 262,50 270,42 285,44
         C 298,46 310,56 324,52
         C 330,50 334,46 338,42" :stroke="color" :stroke-width="strokeWidth" stroke-linecap="round"
      stroke-linejoin="round" />
  </svg>
</template>
