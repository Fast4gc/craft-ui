<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'

const layer = ref(null)
const curtain = ref(null)
const card = ref(null)
const title = ref(null)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let timeline

// The outer edges lag behind the middle of the moving fabric.
const below = 'M0 102 Q50 102 100 102 V145 Q50 145 0 145 Z'
const rising = 'M0 64 Q50 12 100 64 V125 Q50 125 0 125 Z'
const full = 'M0 -2 Q50 -2 100 -2 V102 Q50 102 0 102 Z'
const leaving = 'M0 -3 Q50 -3 100 -3 V39 Q50 86 0 39 Z'
const above = 'M0 -45 Q50 -45 100 -45 V-2 Q50 -2 0 -2 Z'

function play({ style, source, initial, swap, done }) {
  if (initial || motion.matches) {
    swap()
    done()
    return
  }
  const open = !!style
  const duration = open ? .58 : .32
  const size = Math.min(innerWidth * .28, innerHeight * .24, 250)
  const rect = source?.getBoundingClientRect()
  const fromGallery = source?.closest('.slide') && rect.bottom > 0 && rect.top < innerHeight
  gsap.set(layer.value, { visibility: 'visible' })
  gsap.set(curtain.value, { attr: { d: below } })
  gsap.set([title.value, card.value], { opacity: 0 })
  timeline = gsap.timeline({
    onComplete() {
      layer.value.style.visibility = 'hidden'
      timeline = null
      done()
    }
  })
  if (open) {
    card.value.className = 'poster art-' + style.cover
    title.value.textContent = style.title
    const matrix = fromGallery ? new DOMMatrix(getComputedStyle(source.parentNode).transform) : null
    const tilt = matrix ? Math.atan2(matrix.b, matrix.a) : 0
    const scale = matrix ? Math.hypot(matrix.a, matrix.b) * new DOMMatrix(getComputedStyle(source).transform).a : 1
    const width = fromGallery ? source.offsetWidth * scale : size * .72
    const centerY = innerHeight / 2 - title.value.offsetHeight / 2 - 8
    gsap.set(card.value, {
      width: size, xPercent: -50, yPercent: -50,
      x: fromGallery ? rect.left + rect.width / 2 : innerWidth / 2,
      y: fromGallery ? rect.top + rect.height / 2 : centerY + 44,
      rotation: tilt * 180 / Math.PI, scale: width / size, opacity: fromGallery ? 1 : 0
    })
    if (fromGallery) source.style.visibility = 'hidden'
    timeline
      .to(card.value, { x: innerWidth / 2, y: centerY, rotation: 0, scale: 1,
        opacity: 1, duration: .68, ease: 'power3.inOut' }, 0)
      .set(title.value.parentNode, { top: centerY + size * 2/3 + 14 }, 0)
      .fromTo(title.value, { yPercent: 110, opacity: 1 },
        { yPercent: 0, duration: .35, ease: 'power3.out' }, .52)
      .to(title.value, { yPercent: -110, duration: .23, ease: 'power2.in' }, 1.02)
      .to(card.value, { y: centerY - 65, scale: .86, opacity: 0, duration: .28, ease: 'power2.in' }, .92)
  }
  const start = open ? .09 : 0
  const reveal = open ? 1.06 : .32
  timeline
    .to(curtain.value, { attr: { d: rising }, duration: duration/2, ease: 'power1.in' }, start)
    .to(curtain.value, { attr: { d: full }, duration: duration/2, ease: 'power1.out' }, start + duration/2)
    .call(() => {
      if (fromGallery) source.style.removeProperty('visibility')
      swap()
    }, [], start + duration)
    .to(curtain.value, { attr: { d: leaving }, duration: duration/2, ease: 'power1.in' }, reveal)
    .to(curtain.value, { attr: { d: above }, duration: duration/2, ease: 'power1.out' }, reveal + duration/2)
}

function finish() {
  timeline?.progress(1)
}
defineExpose({ play, finish })
onMounted(() => {
  window.addEventListener('resize', finish)
  motion.addEventListener('change', finish)
})
onUnmounted(() => {
  timeline?.kill()
  window.removeEventListener('resize', finish)
  motion.removeEventListener('change', finish)
})
</script>

<template>
  <div class="wipe" ref="layer" aria-hidden="true">
    <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path ref="curtain" fill="#fff28d"/>
    </svg>
    <div ref="card" class="poster"></div>
    <div class="crop"><span ref="title"></span></div>
  </div>
</template>

<style scoped>
.wipe { position: fixed; inset: 0; z-index: 20; visibility: hidden; overflow: hidden; cursor: wait }
.poster { position: absolute; top: 0; left: 0; border-radius: 4.7% / 3.525% }
.crop { position: absolute; left: 0; width: 100%; overflow: hidden; text-align: center }
.crop span { display: block; font: italic 450 clamp(58px,min(9vw,11svh),160px)/1.15 var(--serif); letter-spacing: -.055em; padding-top: .08em }
</style>
