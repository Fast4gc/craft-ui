<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PosterTrail from './PosterTrail.vue'
import Gallery from './Gallery.vue'
import Guide from './Guide.vue'
import StylePage from './StylePage.vue'
import PageWipe from './PageWipe.vue'
import { styles } from './styles.js'

const selected = ref(0)
const current = computed(() => styles[selected.value])
const detail = ref(-1)
const wipe = ref(null)
const changing = ref(false)
const galleryTitle = document.title
const routes = styles.map(style => '#/estilos/' + style.title.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase())
let origin
const menu = ref(false)
const menuButton = ref(null)
const repo = 'https://github.com/Fast4gc/craft-ui'
gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
const media = gsap.matchMedia()
let smoother

function scrollToSection() {
  if (detail.value >= 0 || changing.value) return
  const anchor = document.getElementById(location.hash.slice(1) || 'galeria')
  if (anchor && smoother) smoother.scrollTo(anchor.id === 'galeria' ? 0 : anchor, true, 'top top')
}
function navigate(event) {
  menu.value = false
  const link = event.target.closest('a[href^="#"]')
  if (!smoother || !link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (location.hash !== link.hash) history.pushState(null, '', link.hash)
  scrollToSection()
}

function openStyle(index) {
  if (changing.value) return
  if (detail.value < 0) {
    origin = document.activeElement
    history.pushState({ fromGallery: true }, '', routes[index])
  } else {
    history.replaceState(history.state, '', routes[index])
  }
  syncPage()
}

function back() {
  if (history.state?.fromGallery) history.back()
  else {
    history.replaceState(null, '', '#galeria')
    syncPage()
  }
}

function escape(event) {
  if (event.key === 'Escape' && routes.includes(location.hash)) back()
}

function syncPage(initial = false) {
  const index = routes.indexOf(location.hash)
  if (changing.value) wipe.value.finish()
  if (index === detail.value) return
  menu.value = false
  const cover = document.querySelector('.slide .art-' + styles[index]?.cover)
  const source = document.querySelector('.project .poster') || cover
  changing.value = true
  wipe.value.play({
    style: styles[index], source, initial: initial === true,
    swap() {
      detail.value = index
      document.title = index < 0 ? galleryTitle : styles[index].title + ' — Craft UI'
    },
    done() {
      changing.value = false
      nextTick(() => {
        const focus = index >= 0 ? document.querySelector('.project') :
          origin || document.querySelector('.slide[aria-current]')
        focus?.focus({ preventScroll: true })
      })
    }
  })
}

onMounted(() => {
  window.addEventListener('hashchange', syncPage)
  window.addEventListener('keydown', escape)
  syncPage(true)
  media.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
    smoother = ScrollSmoother.create({
      wrapper: '#viewport', content: '#galeria', smooth: .66, smoothTouch: 0,
      ease: 'power3.out', onFocusIn: (_, event) => detail.value < 0 && !changing.value && !!event.target.closest("#galeria")
    })
    if (location.hash) scrollToSection()
    window.addEventListener('hashchange', scrollToSection)
    return () => {
      window.removeEventListener('hashchange', scrollToSection)
      smoother?.kill()
      smoother = null
    }
  })
})
onUnmounted(() => {
  window.removeEventListener('hashchange', syncPage)
  window.removeEventListener('keydown', escape)
  media.revert()
})

function closeMenu() {
  if (!menu.value) return
  menu.value = false
  menuButton.value.focus()
}
</script>

<template>
  <svg class="symbols" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <symbol id="mark" viewBox="0 0 36 36">
      <path fill="currentColor" d="M18 1 36 10 18 19 0 10ZM0 18l5-2.5 13 6.5 13-6.5 5 2.5-18 9ZM0 26l5-2.5 13 6.5 13-6.5 5 2.5-18 9Z"/>
    </symbol>
    <symbol id="external" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol>
    <symbol id="prev" viewBox="0 0 24 24"><path d="M21 12H3m8-8-8 8 8 8"/></symbol>
    <symbol id="down" viewBox="0 0 24 24"><path d="M12 3v18m-8-8 8 8 8-8"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="M5 5l14 14M5 19 19 5"/></symbol>
    <symbol id="menu" viewBox="0 0 24 24"><path d="M3 9h18M3 15h18"/></symbol>
    <symbol id="copy" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></symbol>
  </svg>
  <div id="viewport" :inert="detail >= 0 || changing">
  <div id="galeria" @keydown.esc="closeMenu" @click="navigate">
    <header class="bar wrap">
      <a class="brand" href="#galeria"><svg aria-hidden="true"><use href="#mark"/></svg>Craft UI</a>
      <div class="right">
        <a class="pill" href="#instalacao">Instalar skill <svg class="icon" aria-hidden="true"><use href="#down"/></svg></a>
        <button type="button" class="toggle round" aria-label="Menu" ref="menuButton" aria-controls="navigation"
          :aria-expanded="menu" @click.stop="menu = !menu">
          <svg class="icon" aria-hidden="true"><use :href="menu ? '#close' : '#menu'"/></svg>
        </button>
      </div>
      <nav id="navigation" :class="{ open: menu }" aria-label="Principal">
        <a href="#galeria">Galeria</a>
        <a href="#como-funciona">Como funciona</a>
        <a :href="repo" target="_blank" rel="noopener">GitHub <svg class="icon" aria-hidden="true"><use href="#external"/></svg></a>
      </nav>
    </header>
    <main>
      <PosterTrail>
        <div class="intro">
          <h1>Da referência <span>ao <em>código.</em></span></h1>
          <p>Escolha um estilo e copie o prompt para usar com a Craft UI.</p>
        </div>
        <Gallery v-model="selected" @open="openStyle" />
      </PosterTrail>
      <Guide :style-name="current.title" @open-style="openStyle(selected)"/>
    </main>
    <footer>
      <div class="wrap foot">
        <a class="brand" href="#galeria"><svg aria-hidden="true"><use href="#mark"/></svg>Craft UI</a>
        <a :href="repo + '/blob/HEAD/LICENSE'">Licença MIT</a>
        <a href="#galeria">Voltar ao topo <svg class="icon flip" aria-hidden="true"><use href="#down"/></svg></a>
      </div>
    </footer>
  </div>
  </div>
  <StylePage v-if="detail >= 0" :key="detail" :index="detail" :inert="changing"
    @back="back" @next="openStyle"/>
  <PageWipe ref="wipe"/>
</template>
