import { ref } from 'vue'

const isDark = ref(false)

function apply(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
}

export function useTheme() {
  function init() {
    isDark.value = sessionStorage.getItem('theme') === 'dark'
    apply(isDark.value)
  }

  function toggle() {
    isDark.value = !isDark.value
    sessionStorage.setItem('theme', isDark.value ? 'dark' : 'light')
    apply(isDark.value)
  }

  return { isDark, toggle, init }
}
