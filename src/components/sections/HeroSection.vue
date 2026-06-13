<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { gsap } from 'gsap'
import { useTheme } from '@/composables/useTheme'

const heroRef = ref<HTMLElement | null>(null)
const pullEl = ref<HTMLElement | null>(null)

const { toggle: toggleTheme } = useTheme()

function handleCordPull() {
  if (!pullEl.value) return
  gsap.timeline()
    .to(pullEl.value, { y: 38, duration: 0.13, ease: 'power2.in' })
    .to(pullEl.value, { y: 0, duration: 0.9, ease: 'elastic.out(1, 0.25)' })
  toggleTheme()
}

const firstName = 'Narongkorn'
const lastName = 'Kitrungrot'
const firstChars = computed(() => firstName.split(''))
const lastChars = computed(() => lastName.split(''))

const roles = ['Full Stack Developer', 'Creative Technologist', 'Open Source Enthusiast', 'UI/UX Tinkerer']
const currentRole = ref(roles[0])
const displayRole = ref('')
const showCursor = ref(true)
let roleIndex = 0

async function typeRole(text: string) {
  displayRole.value = ''
  for (const char of text) {
    displayRole.value += char
    await new Promise(r => setTimeout(r, 60))
  }
  await new Promise(r => setTimeout(r, 2000))
  for (let i = text.length; i >= 0; i--) {
    displayRole.value = text.slice(0, i)
    await new Promise(r => setTimeout(r, 35))
  }
  await new Promise(r => setTimeout(r, 400))
}

async function cycleRoles() {
  while (true) {
    await typeRole(roles[roleIndex % roles.length]!)
    roleIndex++
  }
}

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
}

function startAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
  tl.fromTo('.hero-greeting', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
    .fromTo('.hero-char-first', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.04 }, '-=0.3')
    .fromTo('.hero-char-last', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.04 }, '-=0.5')
    .fromTo('.hero-role-line', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.2')
    .fromTo('.hero-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')
    .fromTo('.hero-ctas', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')
    .fromTo('.hero-socials', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.3')
    .fromTo('.hero-visual', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 1 }, '-=1.2')
    .fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2')
  cycleRoles()
}

onMounted(() => {
  startAnimations()
})

const socials = [
  { label: 'GitHub', href: 'https://github.com/T0b1e' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/narongkorn-kitrungrot-03b73a27a/' },
  { label: 'Fastwork', href: 'https://fastwork.co/user/narongkornk/web-development-55660213' },
  { label: 'Email', href: 'mailto:narongkorn.tob@gmail.com' },
]
</script>

<template>
  <section id="top" ref="heroRef" class="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#1C3520]">
    <!-- Cutting mat: major grid (50px) layered over minor grid (10px) -->
    <div class="absolute inset-0" style="
      background-image:
        linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px),
        linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px);
      background-size:
        50px 50px,
        50px 50px,
        10px 10px,
        10px 10px;
    " />

    <!-- Pull cord — toggles dark/light theme, state persisted via useTheme/localStorage -->
    <div
      class="absolute top-0 right-10 z-10 hidden md:flex flex-col items-center cursor-pointer group select-none"
      data-hover
      @click="handleCordPull"
    >
      <!-- Ceiling mount -->
      <div class="w-5 h-3 rounded-b-lg bg-white/15 border border-t-0 border-white/20" />
      <!-- Fixed cord segment -->
      <div class="w-px h-20 bg-white/20" />
      <!-- Animated pull piece -->
      <div ref="pullEl" class="flex flex-col items-center">
        <div class="w-px h-3 bg-white/20" />
        <div class="w-4 h-7 rounded-full border border-white/40 bg-white/5 group-hover:border-white/70 group-hover:bg-white/10 transition-all duration-200 flex items-center justify-center">
          <div class="w-0.5 h-4 rounded-full bg-white/35 group-hover:bg-white/60 transition-colors duration-200" />
        </div>
      </div>
    </div>

    <!-- Ambient golden glow — top-right corner -->
    <div class="absolute top-0 right-0 w-[500px] h-[400px] rounded-full blur-[120px] opacity-[0.08] bg-[#C9A227]" />
    <!-- Ambient depth shadow — bottom-left -->
    <div class="absolute bottom-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-25 bg-[#0D1F10]" />

    <div class="max-w-6xl mx-auto px-5 sm:px-6 w-full grid md:grid-cols-2 gap-8 md:gap-12 items-center py-10 md:py-16">
      <!-- Left: Text content -->
      <div class="flex flex-col gap-4 md:gap-6">
        <!-- Currently building banner -->
        <div
          class="hero-greeting inline-flex flex-wrap items-center gap-2 self-start px-3.5 py-2 rounded-2xl bg-white/[0.08] border border-white/10 shadow-sm backdrop-blur-sm">
          <span class="relative flex h-2 w-2 flex-shrink-0">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
              style="animation-duration: 1.4s;" />
            <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span class="text-xs text-white/60 font-medium">Currently building</span>
          <span class="h-3 w-px bg-white/10" />
          <a href="https://github.com/T0b1e/fakwainaijai" target="_blank" rel="noopener"
            class="inline-flex items-center gap-1 text-xs font-semibold text-[#C9A227] bg-[#C9A227]/10 px-2 py-0.5 rounded-full hover:bg-[#C9A227] hover:text-[#1C1C1E] transition-all duration-200">
            <span class="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
            fakwainaijai
          </a>
          <a href="https://github.com/T0b1e/warehouse-backoffice" target="_blank" rel="noopener"
            class="inline-flex items-center gap-1 text-xs font-semibold text-white/50 bg-white/5 px-2 py-0.5 rounded-full border border-white/10 hover:border-[#C9A227]/50 hover:text-[#C9A227] transition-all duration-200">
            <span class="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
            warehouse-backoffice
          </a>
        </div>

        <!-- Thai greeting -->
        <div class="hero-greeting flex items-center gap-3">
          <span class="font-thai text-[#C9A227] text-base font-medium tracking-wider">สวัสดีครับ</span>
          <span class="text-xl">👋</span>
          <span class="h-px flex-1 max-w-[60px] bg-white/10" />
        </div>

        <!-- Name -->
        <div>
          <div class="overflow-hidden">
            <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none">
              <span v-for="(char, i) in firstChars" :key="`f${i}`" class="hero-char-first inline-block"
                :class="char === ' ' ? 'w-4' : ''">{{ char }}</span>
            </h1>
          </div>
          <div class="overflow-hidden mt-1">
            <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none text-gradient-gold">
              <span v-for="(char, i) in lastChars" :key="`l${i}`" class="hero-char-last inline-block"
                :class="char === ' ' ? 'w-4' : ''">{{ char }}</span>
            </h1>
          </div>
        </div>

        <!-- Animated role -->
        <div class="hero-role-line flex items-center gap-2 text-lg text-white/55">
          <span class="font-light">I'm a</span>
          <span class="font-semibold text-white">{{ displayRole }}</span>
          <span class="animate-blink text-[#C9A227] font-light">|</span>
        </div>

        <!-- Description -->
        <p class="hero-desc text-white/55 leading-relaxed max-w-md font-thai text-base">I'm just a normal nerd guy,
          whose love to play with new tech, I do love do automation tools.
        </p>

        <!-- CTA buttons -->
        <div class="hero-ctas flex flex-wrap items-center gap-4">
          <a href="#projects" data-hover
            class="px-6 py-3 bg-[#C9A227] text-[#1C1C1E] text-sm font-semibold rounded-full hover:bg-[#E8C230] transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A227]/30"
            @click.prevent="scrollTo('#projects')">
            View My Work
          </a>
          <a href="#contact" data-hover
            class="px-6 py-3 border border-[#C9A227]/40 text-white text-sm font-medium rounded-full hover:border-[#C9A227] hover:text-[#C9A227] transition-all duration-300"
            @click.prevent="scrollTo('#contact')">
            Get in Touch
          </a>
        </div>
      </div>

      <!-- Right: Visual card -->
      <div class="hero-visual flex justify-center items-center mt-2 md:mt-0">
        <div class="relative w-full max-w-sm md:max-w-none mb-8 md:mb-0">
          <!-- Decorative rings — desktop only -->
          <div class="hidden md:block absolute -inset-3 rounded-3xl border border-dashed border-white/10 animate-spin"
            style="animation-duration: 20s;" />
          <div class="hidden md:block absolute -inset-0.5 rounded-3xl border border-dashed border-[#C9A227]/25 animate-spin"
            style="animation-duration: 14s; animation-direction: reverse;" />

          <!-- Photo -->
          <div class="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10"
            style="aspect-ratio: 16/10;">
            <img src="/img/5392.jpg" alt="Narongkorn Kitrungrot" class="w-full h-full object-cover object-center" />

            <!-- Status badge overlay -->
            <div
              class="absolute bottom-3 right-3 flex items-center gap-2 bg-[#1C3520]/80 backdrop-blur-sm rounded-xl px-3 py-2 border border-white/10 shadow-sm">
              <span class="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span class="text-xs text-white font-thai font-medium">Fukuoka, Japan</span>
            </div>

            <!-- Signature card — inset on mobile, offset on desktop -->
            <div
              class="absolute bottom-3 left-3 md:hidden bg-white rounded-xl shadow-lg border border-white/10 px-2.5 pt-2.5 pb-1.5 w-28">
              <p class="text-[9px] text-[#6B7280] uppercase tracking-[0.2em] mb-1">Signature</p>
              <svg viewBox="80 270 1000 530" xmlns="http://www.w3.org/2000/svg" class="w-full" aria-hidden="true">
                <path
                  d="M516.73,560.736c1.668,-17.712 16.895,-36.424 25.167,-51.379c21.505,-38.884 62.185,-99.501 45.475,-147.048c-10.499,-29.875 -66.853,-23.386 -90.405,-23.022c-9.276,0.143 -18.525,0.654 -27.772,1.383c-0.353,0.028 -9.778,0.986 -9.787,0.768c-0.062,-1.476 9.735,-4.769 10.616,-5.126c12.435,-5.034 25.2,-9.225 38.045,-13.077c45.541,-13.657 92.358,-22.915 138.883,-32.5c12.788,-2.635 25.547,-5.355 38.276,-8.263c2.559,-0.585 9.307,-3.428 11.916,-1.573c3.277,2.33 -0.328,11.781 -1.172,14.416c-4.338,13.537 -10.858,26.533 -17.46,39.074c-29.256,55.573 -68.101,105.04 -101.866,157.777c-9.085,14.19 -18.115,28.767 -25.045,44.163c-0.684,1.519 -6.162,12.134 -3.485,13.812c3.775,2.366 15.45,-10.007 17.495,-11.822c15.841,-14.062 31.52,-28.275 47.689,-41.968c62.181,-52.661 144.013,-99.152 188.209,-169.519c2.8,-4.458 5.301,-9.118 7.262,-14.009c12.294,-30.667 -36.397,-9.875 -48.579,-4.655c-6.958,2.981 -37.881,14.667 -16.74,19.355c3.402,0.754 6.86,1.3 10.305,1.807c51.607,7.593 104.916,6.636 156.916,10.277c13.496,0.945 27.024,1.913 40.463,3.508c2.6,0.309 11.559,0.308 12.013,4.401c0.745,6.709 -12.192,13.102 -16.42,15.779c-20.672,13.09 -43.036,23.279 -63.689,36.412c-2.071,1.317 -22.022,12.985 -19.991,17.362c2.611,5.628 28.599,3.792 32.973,3.908c31.928,0.844 63.897,-0.842 95.826,-1.075c9.802,-0.072 19.629,-0.252 29.428,0.091c0.563,0.02 8.569,-0.2 7.727,2.094c-3.633,9.903 -35.276,18.198 -43.346,21.556c-45.353,18.872 -91.508,35.803 -138.095,51.357c-137.652,45.958 -278.288,81.949 -416.779,125.135c-13.861,4.322 -32.738,10.383 -46.667,15.153c-45.936,15.731 -113.956,34.274 -142.239,78.775"
                  fill="none" stroke="#C9A227" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
          </div>

          <!-- Signature card — offset version, desktop only -->
          <div
            class="hidden md:block absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg border border-white/10 px-3 pt-3 pb-2 w-36">
            <p class="text-[10px] text-[#6B7280] uppercase tracking-[0.2em] mb-1">Signature</p>
            <svg viewBox="80 270 1000 530" xmlns="http://www.w3.org/2000/svg" class="w-full" aria-hidden="true">
              <path
                d="M516.73,560.736c1.668,-17.712 16.895,-36.424 25.167,-51.379c21.505,-38.884 62.185,-99.501 45.475,-147.048c-10.499,-29.875 -66.853,-23.386 -90.405,-23.022c-9.276,0.143 -18.525,0.654 -27.772,1.383c-0.353,0.028 -9.778,0.986 -9.787,0.768c-0.062,-1.476 9.735,-4.769 10.616,-5.126c12.435,-5.034 25.2,-9.225 38.045,-13.077c45.541,-13.657 92.358,-22.915 138.883,-32.5c12.788,-2.635 25.547,-5.355 38.276,-8.263c2.559,-0.585 9.307,-3.428 11.916,-1.573c3.277,2.33 -0.328,11.781 -1.172,14.416c-4.338,13.537 -10.858,26.533 -17.46,39.074c-29.256,55.573 -68.101,105.04 -101.866,157.777c-9.085,14.19 -18.115,28.767 -25.045,44.163c-0.684,1.519 -6.162,12.134 -3.485,13.812c3.775,2.366 15.45,-10.007 17.495,-11.822c15.841,-14.062 31.52,-28.275 47.689,-41.968c62.181,-52.661 144.013,-99.152 188.209,-169.519c2.8,-4.458 5.301,-9.118 7.262,-14.009c12.294,-30.667 -36.397,-9.875 -48.579,-4.655c-6.958,2.981 -37.881,14.667 -16.74,19.355c3.402,0.754 6.86,1.3 10.305,1.807c51.607,7.593 104.916,6.636 156.916,10.277c13.496,0.945 27.024,1.913 40.463,3.508c2.6,0.309 11.559,0.308 12.013,4.401c0.745,6.709 -12.192,13.102 -16.42,15.779c-20.672,13.09 -43.036,23.279 -63.689,36.412c-2.071,1.317 -22.022,12.985 -19.991,17.362c2.611,5.628 28.599,3.792 32.973,3.908c31.928,0.844 63.897,-0.842 95.826,-1.075c9.802,-0.072 19.629,-0.252 29.428,0.091c0.563,0.02 8.569,-0.2 7.727,2.094c-3.633,9.903 -35.276,18.198 -43.346,21.556c-45.353,18.872 -91.508,35.803 -138.095,51.357c-137.652,45.958 -278.288,81.949 -416.779,125.135c-13.861,4.322 -32.738,10.383 -46.667,15.153c-45.936,15.731 -113.956,34.274 -142.239,78.775"
                fill="none" stroke="#C9A227" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>

          <!-- Orbit dots — desktop only -->
          <div class="hidden md:block absolute -top-2 left-1/2 w-3 h-3 -translate-x-1/2 rounded-full bg-[#C9A227] shadow-lg" />
          <div class="hidden md:block absolute -bottom-2 left-1/2 w-2 h-2 -translate-x-1/2 rounded-full bg-[#C9A227]/50" />
          <div class="hidden md:block absolute top-1/2 -right-2 w-2 h-2 -translate-y-1/2 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  </section>
</template>
