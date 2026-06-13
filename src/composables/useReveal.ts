import { ref } from 'vue'

const isRevealed = ref(false)

export function useReveal() {
  function reveal() { isRevealed.value = true }
  function toggle() { isRevealed.value = !isRevealed.value }
  return { isRevealed, reveal, toggle }
}
