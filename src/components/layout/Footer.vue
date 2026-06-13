<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-[#1C1C1E] text-white py-10">
    <div class="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-2">
        <span class="text-gradient-blue font-bold text-lg">N.</span>
        <span class="text-sm text-gray-400">Narongkorn — Made with 💛 + Vue 3</span>
      </div>
      <p class="text-xs text-gray-500 font-thai">
        © {{ year }} · สร้างด้วยความรักและกาแฟ ☕
      </p>
    </div>
  </footer>
</template>
