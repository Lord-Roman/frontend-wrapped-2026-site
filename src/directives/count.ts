import type { Directive } from 'vue'
import { int } from '../utils/format'

const frames = new WeakMap<HTMLElement, number>()
function cancel(el: HTMLElement) {
  const frame = frames.get(el)
  if (frame !== undefined) cancelAnimationFrame(frame)
  frames.delete(el)
}
function animate(el: HTMLElement, value: number) {
  cancel(el)
  if (!Number.isFinite(value) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = int(value)
    return
  }
  let start: number | undefined
  function tick(time: number) {
    start ??= time
    const fraction = Math.min((time - start) / 850, 1)
    el.textContent = int(Math.round(value * (1 - Math.pow(1 - fraction, 3))))
    if (fraction < 1) frames.set(el, requestAnimationFrame(tick))
    else frames.delete(el)
  }
  frames.set(el, requestAnimationFrame(tick))
}
export const count: Directive<HTMLElement, number> = {
  mounted(el, { value }) { animate(el, value) },
  updated(el, { value, oldValue }) { if (value !== oldValue) animate(el, value) },
  beforeUnmount: cancel,
}
