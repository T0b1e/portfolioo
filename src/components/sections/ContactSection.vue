<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animate, stagger } from 'animejs'
import BoardingPass3D from '@/components/ui/BoardingPass3D.vue'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const copied = ref(false)

const email = 'narongkorn.tob@gmail.com'

async function copyEmail() {
  await navigator.clipboard.writeText(email)
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

const socials = [
  {
    label: 'GitHub',
    handle: '@T0b1e',
    href: 'https://github.com/T0b1e',
    color: '#1C1C1E',
  },
  {
    label: 'LinkedIn',
    handle: 'Narongkorn K.',
    href: 'https://www.linkedin.com/in/narongkorn-kitrungrot-03b73a27a/',
    color: '#0A66C2',
  },
  {
    label: 'Gmail',
    handle: 'narongkorn.tob',
    href: 'mailto:narongkorn.tob@gmail.com',
    color: '#EA4335',
  },
  {
    label: 'Fastwork',
    handle: 'narongkornk',
    href: 'https://fastwork.co/user/narongkornk/web-development-55660213',
    color: '#FF5E1A',
  },
  {
    label: 'Instagram',
    handle: '@_tob1e_',
    href: 'https://instagram.com/_tob1e_',
    color: '#E1306C',
  },
  {
    label: 'Phone',
    handle: '+66 92 894 5455',
    href: 'tel:+66928945455',
    color: '#22C55E',
  },
]

onMounted(() => {
  if (!sectionRef.value) return

  gsap.fromTo(
    sectionRef.value.querySelectorAll('.reveal-up'),
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 75%' },
    }
  )

  // Set initial hidden state via JS so cards are visible if ScrollTrigger misfires
  gsap.set('.social-card', { opacity: 0, y: 20, scale: 0.95 })

  ScrollTrigger.create({
    trigger: sectionRef.value.querySelector('.social-grid'),
    start: 'top 100%',
    once: true,
    onEnter: () => {
      animate('.social-card', {
        opacity: [0, 1],
        translateY: [20, 0],
        scale: [0.95, 1],
        delay: stagger(80),
        duration: 500,
        ease: 'outBack',
      })
    },
  })
})
</script>

<template>
  <section id="contact" ref="sectionRef" class="py-28 bg-[#FAFAF8] relative overflow-hidden">
    <!-- Background accent -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[#E8E4DC] to-transparent" />

    <div class="max-w-3xl mx-auto px-6 text-center">
      <!-- Label -->
      <div class="reveal-up flex items-center justify-center gap-4 mb-6">
        <span class="h-px w-12 bg-[#E8E4DC]" />
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Contact</span>
        <span class="h-px w-12 bg-[#E8E4DC]" />
      </div>

      <!-- Heading -->
      <h2 class="reveal-up text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-4 leading-tight">
        Let's build something<br />
        <span class="text-gradient-blue">together</span>
      </h2>

      <p class="reveal-up font-thai text-[#6B7280] mb-3 max-w-md mx-auto leading-relaxed">
        ผมพร้อมรับโอกาสใหม่ๆ ไม่ว่าจะเป็น full-time, freelance, หรือแค่แลกเปลี่ยนความคิดเห็น
      </p>
      <p class="reveal-up text-[#6B7280] mb-12 max-w-md mx-auto text-sm">
        Whether it's a job opportunity, collaboration, or just a hello — my inbox is always open.
      </p>

      <!-- Email button -->
      <div class="reveal-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
        <button data-hover
          class="group inline-flex items-center gap-3 px-8 py-4 bg-[#1C1C1E] text-white text-sm font-medium rounded-full hover:bg-[#2563EB] transition-all duration-300 hover:shadow-xl hover:shadow-[#2563EB]/20"
          @click="copyEmail">
          <span>{{ copied ? '✓ Copied!' : email }}</span>
          <span class="text-[#2563EB] group-hover:text-white transition-colors">
            {{ copied ? '' : '⎘' }}
          </span>
        </button>

        <a href="https://mail.google.com/mail/?view=cm&to=narongkorn.tob@gmail.com" target="_blank" rel="noopener" data-hover
          class="inline-flex items-center gap-2 px-6 py-4 border border-[#E8E4DC] text-[#1C1C1E] text-sm font-medium rounded-full hover:border-[#2563EB] hover:text-[#2563EB] transition-all duration-300">
          Open mail app ↗
        </a>

        <a href="https://docs.google.com/forms/d/e/1FAIpQLSfOhjjaX-VWEqIVhINswI9YUsqS_T9rfmMIR8NuKNbJfNn_PA/viewform"
          target="_blank" rel="noopener" data-hover
          class="inline-flex items-center gap-2 px-6 py-4 border border-[#2563EB]/30 text-[#2563EB] text-sm font-medium rounded-full hover:bg-[#2563EB] hover:text-white hover:border-[#2563EB] transition-all duration-300">
          Fill out form ↗
        </a>
      </div>

      <!-- Divider -->
      <div class="reveal-up flex items-center gap-4 mb-10">
        <span class="flex-1 h-px bg-[#E8E4DC]" />
        <span class="text-xs text-[#6B7280] font-thai uppercase tracking-widest">หรือติดต่อผ่าน</span>
        <span class="flex-1 h-px bg-[#E8E4DC]" />
      </div>

      <!-- Social cards -->
      <div class="social-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <a v-for="social in socials" :key="social.label" :href="social.href"
          :target="social.href.startsWith('mailto') || social.href.startsWith('tel') ? '_self' : '_blank'"
          rel="noopener" data-hover
          class="social-card group flex flex-col items-center gap-3 p-5 bg-white border border-[#E8E4DC] rounded-2xl hover:border-[#2563EB] hover:shadow-lg hover:shadow-[#2563EB]/5 transition-all duration-300 hover:-translate-y-1">
          <!-- Platform icon -->
          <div
            class="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            :style="{ background: social.color + '15' }">
            <!-- GitHub -->
            <svg v-if="social.label === 'GitHub'" :fill="social.color" viewBox="0 0 24 24" class="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            <!-- LinkedIn -->
            <svg v-else-if="social.label === 'LinkedIn'" :fill="social.color" viewBox="0 0 24 24" class="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <!-- Gmail -->
            <svg v-else-if="social.label === 'Gmail'" viewBox="0 0 24 24" class="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"
                :fill="social.color" />
            </svg>
            <!-- Fastwork -->
            <svg v-else-if="social.label === 'Fastwork'" viewBox="0 0 24 24" class="w-5 h-5" fill="none"
              xmlns="http://www.w3.org/2000/svg">
              <rect width="24" height="24" rx="6" :fill="social.color" opacity="0.15" />
              <text x="12" y="17" text-anchor="middle" font-family="Arial Black, sans-serif" font-size="12"
                font-weight="900" :fill="social.color">F</text>
            </svg>
            <!-- Instagram -->
            <svg v-else-if="social.label === 'Instagram'" viewBox="0 0 24 24" class="w-5 h-5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="#E1306C" stroke-width="2"/>
              <circle cx="12" cy="12" r="4" stroke="#E1306C" stroke-width="2"/>
              <circle cx="17.5" cy="6.5" r="1" fill="#E1306C"/>
            </svg>
            <!-- Phone -->
            <svg v-else-if="social.label === 'Phone'" viewBox="0 0 24 24" class="w-5 h-5"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                :fill="social.color" />
            </svg>
          </div>

          <div class="text-center">
            <p class="text-xs font-semibold text-[#1C1C1E]">{{ social.label }}</p>
            <p class="text-[10px] text-[#6B7280] mt-0.5 leading-tight">{{ social.handle }}</p>
          </div>
        </a>
      </div>

      <!-- 3D boarding passes (front = data, back = random id) -->
      <div class="reveal-up mt-16 h-[600px]">
        <BoardingPass3D />
      </div>
    </div>
  </section>
</template>
