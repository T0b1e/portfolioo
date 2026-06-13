import { ref } from 'vue'

const isRevealed = ref(typeof window !== 'undefined' && window.innerWidth < 768)

export function useReveal() {
  function reveal() { isRevealed.value = true }
  function toggle() { isRevealed.value = !isRevealed.value }
  return { isRevealed, reveal, toggle }
}
