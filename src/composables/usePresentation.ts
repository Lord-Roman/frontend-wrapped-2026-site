import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'

export function usePresentation(total: number) {
  const index = ref(0)
  const overview = ref(false)
  const fullscreen = ref(false)
  const notice = ref('')
  let timer: ReturnType<typeof setTimeout> | undefined
  let touchX = 0, touchY = 0

  function go(n: number) {
    index.value = Math.max(0, Math.min(total - 1, n))
    overview.value = false
    nextTick(() => {
      document.querySelector('.stage')?.scrollTo(0, 0)
      window.scrollTo(0, 0)
    })
  }
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen()
      else throw new Error('unsupported')
    } catch {
      notice.value = 'Полноэкранный режим недоступен. Используй F11 в браузере.'
      clearTimeout(timer)
      timer = setTimeout(() => { notice.value = '' }, 3500)
    }
  }
  function syncFullscreen() { fullscreen.value = Boolean(document.fullscreenElement) }
  function keys(e: KeyboardEvent) {
    const target = e.target instanceof Element ? e.target : null
    if (e.altKey || e.ctrlKey || e.metaKey || target?.matches('input,textarea,select,[contenteditable]')) return
    if (e.key === 'Escape') { overview.value = false; return }
    if (e.key.toLowerCase() === 'f') { e.preventDefault(); void toggleFullscreen(); return }
    if (e.key.toLowerCase() === 'o') { e.preventDefault(); overview.value = !overview.value; return }
    if (e.key === ' ' && target?.closest('button,a')) return
    switch (e.key) {
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': case ' ': e.preventDefault(); go(index.value + 1); break
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': e.preventDefault(); go(index.value - 1); break
      case 'Home': e.preventDefault(); go(0); break
      case 'End': e.preventDefault(); go(total - 1); break
    }
  }
  function touchStart(e: TouchEvent) {
    const touch = e.changedTouches[0]
    if (touch) { touchX = touch.clientX; touchY = touch.clientY }
  }
  function touchEnd(e: TouchEvent) {
    const touch = e.changedTouches[0]
    if (!touch) return
    const dx = touch.clientX - touchX, dy = touch.clientY - touchY
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index.value + (dx < 0 ? 1 : -1))
  }
  onMounted(() => {
    window.addEventListener('keydown', keys)
    document.addEventListener('fullscreenchange', syncFullscreen)
    syncFullscreen()
  })
  onBeforeUnmount(() => {
    window.removeEventListener('keydown', keys)
    document.removeEventListener('fullscreenchange', syncFullscreen)
    clearTimeout(timer)
  })
  return { index, overview, fullscreen, notice, go, toggleFullscreen, touchStart, touchEnd }
}
