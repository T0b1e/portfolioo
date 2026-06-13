import { ref } from 'vue'

const isDark = ref(false)

function apply(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
}

export function useTheme() {
  function init() {
    isDark.value = localStorage.getItem('pfl-theme') === 'dark'
    
    console.log(isDark.value)
    apply(isDark.value)
  }

  function toggle() {
    isDark.value = !isDark.value
    localStorage.setItem('pfl-theme', isDark.value ? 'dark' : 'light')
    apply(isDark.value)
  }

  return { isDark, toggle, init }
}
