<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { styles } from './styles.js'

gsap.registerPlugin(ScrollTrigger)
const selected = defineModel({ type: Number, required: true })
const emit = defineEmits(['open'])
const deck = ref(null)
const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
const count = styles.length
const stride = .76
const wrap = gsap.utils.wrap(0, count)
const offset = gsap.utils.wrap(-count / 2, count / 2)
const pose = { index: 0, spread: 1, exit: 0, lean: 0 }
let slides = []
let destination = 0
let drag
let dragged = false
let scroll

// Wrap the hidden poster behind the fan so either direction remains continuous.
function paint() {
  const reveal = Math.sin(pose.exit * Math.PI)
  const spread = pose.spread * (1 + reveal * .12)
  slides.forEach((el, i) => {
    const d = offset(i - pose.index)
    const distance = Math.abs(d)
    const x = d * stride * 100 * spread - 46 * pose.exit
    const y = 3.45 * d * d * spread * (1 - pose.exit) + d * 6 * pose.exit
    const rotation = d * 9 * spread * (1 - pose.exit)
    el.style.transform = 'translate3d(' + x + '%, ' + y + '%, 0) rotate(' + rotation + 'deg) skewX(' + pose.lean + 'deg) scale(' + (1 - distance * .034) + ')'
    el.style.zIndex = Math.round(100 - distance * 20)
    el.style.opacity = Math.min(1, (4 - distance) * 2)
    el.style.visibility = distance > 3.98 ? 'hidden' : 'visible'
  })
}

function moveTo(next, keyEvent) {
  destination = next
  selected.value = wrap(next)
  if (keyEvent && slides.includes(keyEvent.target)) {
    nextTick(() => slides[selected.value].focus({ preventScroll: true }))
  }
  gsap.to(pose, { index: next, duration: motion.matches ? 0 : .65,
    ease: 'power3.out', overwrite: 'auto', onUpdate: paint })
}

function choose(i, event) {
  if (event.detail && dragged) return
  emit('open', i)
}

function startDrag(event) {
  if (event.button !== 0 || !event.isPrimary) return
  dragged = false
  drag = { id: event.pointerId, start: event.clientX, from: pose.index, stride: slides[0].offsetWidth * stride }
}

function dragging(event) {
  if (drag?.id !== event.pointerId) return
  const delta = drag.start - event.clientX
  if (!dragged) {
    if (Math.abs(delta) < 6) return
    deck.value.setPointerCapture(event.pointerId)
    gsap.killTweensOf(pose, 'index')
    dragged = true
  }
  pose.index = drag.from + delta / drag.stride
  if (!motion.matches) paint()
}

function endDrag(event) {
  if (drag?.id !== event.pointerId) return
  if (dragged) {
    const travel = pose.index - drag.from
    const step = Math.sign(travel) * Math.floor(Math.abs(travel) + .77)
    moveTo(Math.round(drag.from) + step)
  }
  drag = null
}

function setupMotion() {
  scroll?.kill()
  gsap.killTweensOf(pose)
  Object.assign(pose, { index: destination, exit: 0, spread: 1, lean: 0 })
  paint()
  if (motion.matches) return
  gsap.from(pose, { spread: .25, duration: 1.15, ease: 'power4.out', onUpdate: paint })
  const lean = gsap.quickTo(pose, 'lean', { duration: .38, ease: 'power2.out', onUpdate: paint })
  scroll = ScrollTrigger.create({
    trigger: deck.value, start: 'clamp(top 34%)', end: 'bottom top',
    onUpdate: self => {
      pose.exit = self.progress
      pose.lean = gsap.utils.clamp(-6, 6, -self.getVelocity() / 390)
      paint()
      lean(0, pose.lean)
    }
  })
}
onMounted(() => {
  slides = Array.from(deck.value.children)
  setupMotion()
  motion.addEventListener('change', setupMotion)
})
onUnmounted(() => {
  motion.removeEventListener('change', setupMotion)
  scroll?.kill()
  gsap.killTweensOf(pose)
})
</script>

<template>
  <section class="gallery" aria-label="Galeria de estilos" aria-roledescription="carrossel"
    @keydown.left.prevent="moveTo(destination - 1, $event)" @keydown.right.prevent="moveTo(destination + 1, $event)">
    <div ref="deck" class="deck" @pointerdown="startDrag" @pointermove="dragging"
      @pointerup="endDrag" @pointercancel="endDrag" @lostpointercapture="endDrag">
      <button v-for="(item,i) in styles" :key="item.title" type="button" class="slide" :data-title="item.title"
        :aria-label="'Abrir estilo ' + item.title"
        :tabindex="selected === i ? 0 : -1" :aria-current="selected === i ? 'true' : undefined"
        @click="choose(i,$event)">
        <span class="poster" :class="'art-' + item.cover" role="img" :aria-label="item.alt"></span>
      </button>
    </div>
    <div class="controls wrap">
      <div class="position" aria-live="polite" aria-atomic="true">
        <span class="digits">0{{ selected + 1 }} <span>/ 0{{ count }}</span></span>
        <span class="theme">{{ styles[selected].theme }}</span>
      </div>
      <div class="actions">
        <button type="button" class="round" aria-label="Estilo anterior" @click="moveTo(destination - 1)">
          <svg class="icon" aria-hidden="true"><use href="#prev"/></svg>
        </button>
        <button type="button" class="pill" @click="emit('open', selected)">Ver prompt
          <svg class="icon" aria-hidden="true"><use href="#external"/></svg>
        </button>
        <button type="button" class="round" aria-label="Próximo estilo" @click="moveTo(destination + 1)">
          <svg class="icon flip" aria-hidden="true"><use href="#prev"/></svg>
        </button>
      </div>
      <div class="hint">
        <svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
          <path d="M6 6 2 10l4 4m14-8 4 4-4 4M2 10h7m8 0h7M13 4v12" stroke="currentColor" stroke-width="1.5" fill="none"/>
        </svg>
        Arraste para explorar
      </div>
    </div>
  </section>
</template>
