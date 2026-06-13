<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const sigPath = ref<SVGPathElement | null>(null)

const stats = [
  { value: 50, suffix: '+', label: 'Repo' },
  { value: 10, suffix: '+', label: 'Shiped' },
  { value: 2, suffix: ' yrs', label: 'Experience' },
  { value: 999, suffix: '', label: 'Coffees ☕' },

]

const displayValues = ref(stats.map(() => 0))

function animateCounter(index: number, target: number) {
  const start = performance.now()
  const duration = 1800

  function step(now: number) {
    const progress = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    displayValues.value[index] = Math.round(eased * target)
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

onMounted(() => {
  if (!sectionRef.value) return

  gsap.fromTo(
    sectionRef.value.querySelectorAll('.reveal-up'),
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 75%',
      },
    }
  )

  ScrollTrigger.create({
    trigger: sectionRef.value.querySelector('.stats-grid'),
    start: 'top 80%',
    onEnter: () => {
      stats.forEach((s, i) => animateCounter(i, s.value))
    },
  })

  if (sigPath.value) {
    const len = sigPath.value.getTotalLength()
    sigPath.value.style.strokeDasharray = `${len}`
    sigPath.value.style.strokeDashoffset = `${len}`

    ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 70%',
      onEnter: () => {
        gsap.to(sigPath.value, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: 'power2.out',
        })
      },
    })
  }
})
</script>

<template>
  <section id="about" ref="sectionRef" class="py-28 bg-[#FAFAF8]">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Section label -->
      <div class="reveal-up flex items-center gap-4 mb-12">
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">About Me</span>
        <span class="h-px w-16 bg-[#E8E4DC]" />
      </div>

      <div class="grid md:grid-cols-2 gap-16 items-center">
        <!-- Left: Photo placeholder -->
        <div class="reveal-up relative">
          <div class="relative w-full max-w-sm mx-auto">
            <!-- Photo frame -->
            <div class="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <img src="/img/5392.jpg" alt="Narongkorn Kitrungrot"
                class="absolute inset-0 w-full h-full object-cover object-center" />
            </div>

            <!-- Gold accent -->
            <div class="absolute -top-3 -left-3 w-16 h-16 rounded-xl border-2 border-[#2563EB] opacity-30" />
          </div>
        </div>

        <!-- Right: Content -->
        <div class="flex flex-col gap-6">
          <h2 class="reveal-up text-4xl md:text-5xl font-bold text-[#1C1C1E] leading-tight">
            A curious builder<br />
            <span class="text-gradient-blue">who loves craft</span>
          </h2>

          <div class="reveal-up space-y-4 text-[#6B7280] leading-relaxed">
            <p class="font-thai">
              ผมเป็นนักพัฒนา Full Stack จบใหม่ที่หลงใหลในการสร้างผลิตภัณฑ์ดิจิทัลที่ทั้งสวยงาม ใช้งานง่าย และมี
              performance ที่ดี
            </p>
            <p>
              I specialize in building interactive web experiences with modern tools. When I'm not coding, you'll find
              me exploring new frameworks, contributing to open source, or obsessing over UI details that most people
              won't notice — but will definitely feel.
            </p>
          </div>

          <!-- Tags -->
          <div class="reveal-up flex flex-wrap gap-2">
            <span v-for="tag in ['Vue.js', 'TypeScript', 'Node.js', 'GSAP', 'UI/UX', 'Open Source']" :key="tag"
              class="px-3 py-1.5 text-xs font-medium bg-[#EFF6FF] text-[#2563EB] rounded-full border border-[#93C5FD]">
              {{ tag }}
            </span>
          </div>

          <!-- Download CV -->
          <div class="reveal-up">
            <a href="#" data-hover
              class="inline-flex items-center gap-2 text-sm font-medium text-[#1C1C1E] hover:text-[#2563EB] transition-colors duration-300">
              <span>Download CV</span>
              <span class="text-lg">↓</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Stats row -->
      <div class="stats-grid grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-12 border-t border-[#E8E4DC]">
        <div v-for="(stat, i) in stats" :key="stat.label" class="text-center">
          <p class="text-4xl font-bold text-[#1C1C1E] tabular-nums">
            {{ displayValues[i] }}{{ stat.suffix }}
          </p>
          <p class="text-sm text-[#6B7280] mt-1 font-thai">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
