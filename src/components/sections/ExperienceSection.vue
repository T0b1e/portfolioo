<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const timelineRef = ref<HTMLElement | null>(null)

const experiences = [
  {
    type: 'work',
    icon: '🏭',
    role: 'Freelance Full Stack Developer',
    company: 'Warehouse Management System / ERP',
    companyThai: 'บริษัทโลจิสติกส์ สงขลา',
    period: 'Mar 2024 — Present',
    duration: 'Ongoing',
    description:
      'Designed and deployed a full-scale ERP system for a logistics firm in Songkhla, Thailand. A back-office system featuring a dashboard, master data management, and system utilities.',
    highlights: ['Next.js', 'ElysiaJS', 'PostgreSQL', 'PWA'],
    bullets: [
      'Automated logistics workflows for Goods Receipt (GR), Goods Issue (GI), and Inventory Movement.',
      'Built a Progressive Web App (PWA) enabling on-site operators to perform mobile item searches, location management, QR lookups, and schedule tracking via an integrated calendar.',
    ],
    featured: true,
  },
  {
    type: 'work',
    icon: '📋',
    role: 'Freelance Full Stack Developer',
    company: 'Website Form Proposal',
    companyThai: 'เครื่องมือภายในองค์กร',
    period: 'Jan 2025 — Mar 2025',
    duration: '3 months',
    description:
      'A structured internal tool that gives staff a formal way to submit legal requests to the back office. Every request goes through a single, trackable submission flow — keeping the back office organised and accountable with nothing falling through the cracks.',
    highlights: ['HTML', 'CSS', 'JS', 'PHP'],
    bullets: [],
  },
  {
    type: 'work',
    icon: '📁',
    role: 'Freelance Full Stack Developer',
    company: 'File Search',
    companyThai: 'ระบบค้นหาเอกสาร',
    period: 'Oct 2024 — Jan 2025',
    duration: '4 months',
    description:
      'Built around one frustration: important documents are useless if no one can find what they need inside them. Puts criteria front and centre, making it easy to locate the right section quickly — without fighting the interface.',
    highlights: ['HTML', 'CSS', 'JS', 'PHP'],
    bullets: [],
  },
  {
    type: 'work',
    icon: '📝',
    role: 'Freelance Full Stack Developer',
    company: 'Working Log',
    companyThai: 'ระบบบันทึกการทำงาน',
    period: 'Oct 2024 — Nov 2024',
    duration: '2 months',
    description:
      'A daily record-keeping tool where each team member logs what they worked on, which job it belonged to, and what was accomplished that day. File submission is built in — no gap between a task being done and it being properly documented.',
    highlights: ['HTML', 'CSS', 'JS', 'PHP'],
    bullets: [],
  },
]

onMounted(() => {
  if (!sectionRef.value) return

  gsap.fromTo(
    sectionRef.value.querySelectorAll('.reveal-up'),
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 75%' },
    },
  )

  gsap.fromTo(
    '.timeline-progress',
    { scaleY: 0 },
    {
      scaleY: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'top',
      scrollTrigger: { trigger: timelineRef.value, start: 'top 70%' },
    },
  )

  gsap.fromTo(
    '.timeline-item',
    { x: -30, opacity: 0 },
    {
      x: 0, opacity: 1, duration: 0.7, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: timelineRef.value, start: 'top 75%' },
    },
  )
})
</script>

<template>
  <section id="experience" ref="sectionRef" class="py-28 bg-white">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Label -->
      <div class="reveal-up flex items-center gap-4 mb-4">
        <span class="text-[#2563EB] text-xs uppercase tracking-[0.3em] font-semibold">Experience</span>
        <span class="h-px w-16 bg-[#E8E4DC]" />
      </div>

      <h2 class="reveal-up text-4xl md:text-5xl font-bold text-[#1C1C1E] mb-4">
        Client work
      </h2>
      <p class="reveal-up text-[#6B7280] font-thai mb-14 max-w-lg">
        งาน freelance ที่ส่งมอบให้ลูกค้าจริง ตั้งแต่ระบบ ERP ขนาดใหญ่ไปจนถึง internal tools
      </p>

      <!-- Timeline -->
      <div ref="timelineRef" class="relative">
        <!-- Vertical line -->
        <div class="absolute left-5 top-0 bottom-0 w-px bg-[#E8E4DC]">
          <div class="timeline-progress absolute inset-0 bg-gradient-to-b from-[#2563EB] via-[#93C5FD] to-[#E8E4DC]" />
        </div>

        <div class="space-y-8 pl-14">
          <div v-for="(exp, i) in experiences" :key="i" class="timeline-item relative">
            <!-- Timeline dot -->
            <div class="absolute -left-9 top-2 w-4 h-4 rounded-full border-2 border-white shadow-md bg-[#2563EB]">
              <span class="absolute w-6 h-6 -top-1 -left-1 rounded-full bg-[#2563EB] opacity-20 animate-ping"
                style="animation-duration: 3s" />
            </div>

            <!-- Card -->
            <div
              class="group bg-[#FAFAF8] border rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[#2563EB]/5"
              :class="exp.featured ? 'border-[#93C5FD] ring-1 ring-[#93C5FD]' : 'border-[#E8E4DC] hover:border-[#2563EB]/40'">
              <!-- Top row -->
              <div class="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div class="flex items-center gap-2 mb-1">
                    <span class="text-lg">{{ exp.icon }}</span>
                    <h3 class="font-bold text-[#1C1C1E] text-base">{{ exp.company }}</h3>
                    <span v-if="exp.featured"
                      class="text-[10px] font-semibold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded-full">Flagship</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <p class="text-sm font-medium text-[#2563EB]">{{ exp.role }}</p>
                    <span class="text-xs text-[#6B7280] font-thai">({{ exp.companyThai }})</span>
                  </div>
                </div>
                <div class="text-right flex-shrink-0">
                  <p class="text-xs font-medium text-[#1C1C1E]">{{ exp.period }}</p>
                  <p class="text-xs text-[#6B7280] mt-0.5">{{ exp.duration }}</p>
                </div>
              </div>

              <!-- Description -->
              <p class="text-sm text-[#6B7280] leading-relaxed mb-3">{{ exp.description }}</p>

              <!-- Bullet points for flagship -->
              <ul v-if="exp.bullets.length" class="mb-4 space-y-1.5">
                <li v-for="bullet in exp.bullets" :key="bullet" class="text-sm text-[#6B7280] flex gap-2">
                  <span class="text-[#2563EB] flex-shrink-0 mt-0.5">›</span>
                  {{ bullet }}
                </li>
              </ul>

              <!-- Tech highlights -->
              <div class="flex flex-wrap gap-2">
                <span v-for="hl in exp.highlights" :key="hl"
                  class="text-xs px-2.5 py-1 rounded-full bg-white border border-[#E8E4DC] text-[#6B7280]">
                  {{ hl }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
