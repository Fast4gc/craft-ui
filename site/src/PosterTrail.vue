<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'

const stage = ref(null)
const map = ref(null)
const filter = ref(null)
const label = ref(null)
const hint = ref('')
const media = gsap.matchMedia()

// A coarse vector field is enough. SVG interpolates the two channels at
// display resolution, sampling the live lettering and overlapping covers.
function liquid(surface, image, displacement) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  let pixels, w, h, bounds, frame, last, tick, point, deckTop, captionTop
  const cell = 7
  const strokes = []

  function reset() {
    cancelAnimationFrame(frame)
    frame = last = point = null
    strokes.length = 0
    surface.style.filter = ''
    displacement.setAttribute('scale', 0)
  }

  function draw(now) {
    if (now - point.time > 620) return reset()
    frame = requestAnimationFrame(draw)
    if (now - tick < 15) return
    tick = now
    while (strokes.length && now - strokes[0].time > 620) strokes.shift()
    if (!strokes.length) return reset()
    // Neutral displacement is 0.5 in both red and green.
    const data = pixels.data
    new Uint32Array(data.buffer).fill(0xff008080)
    for (const s of strokes) {
      const age = Math.max(0, (now - s.time) / 620)
      const r = (72 + age * 54) / cell
      const cx = (s.x + s.dx * age * 1.9) / cell
      const cy = (s.y + s.dy * age * 1.9) / cell
      const gain = (1 - age) ** 2 * Math.min(1, s.speed / 12)
      const x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(w, cx + r)
      for (let y = Math.max(0, Math.floor(cy - r)); y < Math.min(h, cy + r); y++) {
        // Leave the caption still and ramp up across the gap before the covers.
        const row = y * cell
        const intensity = row < captionTop ? .15 : Math.min(1, Math.max(0, (row - deckTop) / 42))
        if (!intensity) continue
        for (let x = x0; x < x1; x++) {
          const u = (x - cx) / r, v = (y - cy) / r
          const d = u*u + v*v
          if (d >= 1) continue
          const i = (y * w + x) * 4
          const wake = intensity * gain * (1 - d) ** 2
          const wave = 44 * Math.cos(d * 9 - age * 11)
          data[i] += wake * (u * wave - s.dx * 2.6)
          data[i+1] += wake * (v * wave - s.dy * 2.6)
        }
      }
    }
    ctx.putImageData(pixels, 0, 0)
    image.setAttribute('href', canvas.toDataURL())
    displacement.setAttribute('scale', Math.max(0, Math.min(78, (620 - now + point.time) * .6)))
    surface.style.filter = 'url(#liquid)'
  }

  return { reset, push(x, y) {
    const time = performance.now()
    if (!last) {
      bounds = surface.getBoundingClientRect()
      deckTop = surface.querySelector('.deck').getBoundingClientRect().top - bounds.top
      captionTop = surface.querySelector('.intro p').getBoundingClientRect().top - bounds.top - cell
    }
    point = { x: x - bounds.left, y: y - bounds.top, time }
    if (!last || time - last.time > 100) last = point
    const dx = point.x - last.x, dy = point.y - last.y
    const length = Math.hypot(dx, dy)
    if (length < 6) return
    if (!frame) {
      w = canvas.width = Math.ceil(bounds.width / cell)
      h = canvas.height = Math.ceil(bounds.height / cell)
      pixels = ctx.createImageData(w, h)
      tick = 0
      frame = requestAnimationFrame(draw)
    }
    const steps = Math.min(12, Math.ceil(length / 16))
    for (let i = 1; i <= steps; i++) {
      strokes.push({ x: last.x + dx*i/steps, y: last.y + dy*i/steps,
        dx: dx/steps, dy: dy/steps, speed: length/Math.max(1, time - last.time)*12, time })
    }
    last = point
  }}
}

onMounted(() => {
  media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const chip = label.value
    const field = liquid(stage.value, map.value, filter.value)
    const followX = gsap.quickTo(chip, 'x', { duration: .16, ease: 'power3.out' })
    const followY = gsap.quickTo(chip, 'y', { duration: .16, ease: 'power3.out' })
    let target, timer
    function hide() {
      target = null
      clearTimeout(timer)
      chip.classList.remove('visible')
    }
    function reset() {
      hide()
      field.reset()
    }
    function move(e) {
      if (e.pointerType !== 'mouse' || e.buttons || !e.target.closest('.intro, .deck')) return hide()
      field.push(e.clientX, e.clientY)
      const slide = e.target.closest('.slide')
      if (slide !== target) {
        hide()
        target = slide
        if (slide) {
          hint.value = 'Ver ' + slide.dataset.title
          timer = setTimeout(() => chip.classList.add('visible'), 85)
        }
      }
      if (slide) {
        followX(Math.min(e.clientX + 14, innerWidth - 142))
        followY(Math.min(e.clientY + 12, innerHeight - 48))
      }
    }
    const listeners = new AbortController()
    const options = { signal: listeners.signal, passive: true }
    window.addEventListener('pointermove', move, options)
    for (const event of ['scroll','resize','blur','pointerdown','keydown','hashchange']) {
      window.addEventListener(event, reset, options)
    }
    document.documentElement.addEventListener('pointerleave', reset, options)
    return () => {
      listeners.abort()
      reset()
    }
  })
})
onUnmounted(() => media.revert())
</script>

<template>
  <svg class="symbols" aria-hidden="true">
    <filter id="liquid" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feImage ref="map" preserveAspectRatio="none" result="field"/>
      <feDisplacementMap ref="filter" in="SourceGraphic" in2="field" scale="0" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </svg>
  <div ref="stage"><slot/></div>
  <Teleport to="body">
    <div ref="label" class="follower" aria-hidden="true">
      <span>{{ hint }}<svg class="icon"><use href="#external"/></svg></span>
    </div>
  </Teleport>
</template>

<style scoped>
.follower { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 6 }
.follower span {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 8px 11px;
  font-size: 14px;
  font-weight: 550;
  letter-spacing: -.02em;
  color: var(--ink);
  background: #fff28d;
  border-radius: 4px;
  transform-origin: top left;
  opacity: 0;
  transform: scale(.28,.6) rotate(-8deg);
  transition: opacity .12s, transform .23s var(--ease);
}
.follower.visible span { opacity: 1; transform: none }
.follower .icon { width: 15px; height: 15px }
</style>
