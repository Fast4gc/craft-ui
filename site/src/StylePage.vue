<script setup>
import { ref } from 'vue'
import { styles, promptFor } from './styles.js'

const { index } = defineProps({ index: { type: Number, required: true } })
defineEmits(['back','next'])
const style = styles[index]
const next = (index + 1) % styles.length
const prompt = promptFor(style)
const promptText = ref(null)
const copyStatus = ref('')

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(prompt)
  } catch {
    const selection = window.getSelection()
    selection.selectAllChildren(promptText.value)
    try {
      if (!document.execCommand('copy')) throw new Error()
      selection.removeAllRanges()
    } catch {
      copyStatus.value = 'Texto selecionado. Use a opção Copiar.'
      return
    }
  }
  copyStatus.value = 'Prompt copiado'
}
</script>

<template>
  <main class="project" aria-labelledby="style-title" tabindex="-1">
    <div class="spread wrap">
      <header>
        <button type="button" @click="$emit('back')">
          <svg class="icon" aria-hidden="true"><use href="#prev"/></svg>Galeria
        </button>
        <div class="brand"><svg aria-hidden="true"><use href="#mark"/></svg>Craft UI</div>
        <button type="button" @click="$emit('next',next)">
          <span>Próximo<span class="long"> estilo</span></span>
          <svg class="icon flip" aria-hidden="true"><use href="#prev"/></svg>
        </button>
      </header>
      <div class="layout">
        <div class="poster" role="img" :aria-label="style.alt" :class="'art-' + style.cover"></div>
        <article>
          <div class="folio">
            <span>0{{ index + 1 }} <span>/ 0{{ styles.length }}</span></span>
            {{ style.theme }}
          </div>
          <h1 id="style-title">{{ style.title }}</h1>
          <p ref="promptText">{{ prompt }}</p>
          <button class="pill" type="button" @click="copyPrompt">
            <svg class="icon" aria-hidden="true"><use href="#copy"/></svg>
            <span aria-live="polite">{{ copyStatus || 'Copiar prompt' }}</span>
          </button>
        </article>
      </div>
    </div>
  </main>
</template>

<style scoped>
.project {
  position: fixed;
  inset: 0;
  z-index: 10;
  background: var(--paper);
  overflow: auto;
  overscroll-behavior: contain;
  outline: 0;
}
.spread { min-height: 100%; display: flex; flex-direction: column }
header, header button, .folio { display: flex; align-items: center; justify-content: space-between }
header { position: relative; padding: clamp(14px,2.6vh,36px) 0; border-bottom: 1px solid var(--line) }
header button { min-height: 44px; gap: 12px; font-weight: 530; letter-spacing: -.02em }
header button:hover { text-decoration: underline; text-underline-offset: 5px }
.brand { position: absolute; left: 50%; transform: translateX(-50%) }
.layout {
  flex: 1;
  display: grid;
  grid-template-columns: min(42vw, 56svh, 650px) minmax(0, 625px);
  align-items: center;
  justify-content: center;
  padding-block: clamp(32px,5svh,80px);
  gap: clamp(44px,7vw,130px);
}
.poster { border-radius: 2.5% / 1.875%; box-shadow: var(--shadow) }
.folio { padding-bottom: 14px; font-size: 16px; border-bottom: 1px solid var(--line); font-weight: 520; font-variant-numeric: tabular-nums }
.folio span span { color: var(--muted) }
h1 { margin: .25em 0 .08em; font: italic 440 clamp(90px,10vw,177px)/.98 var(--serif); letter-spacing: -.061em }
p { margin: 0 0 1.6em; font-size: clamp(17px,1.38vw,23px); letter-spacing: -.016em; line-height: 1.46; user-select: all }
@media (max-width: 740px) {
  .layout { grid-template-columns: 1fr; gap: 32px; padding-block: 26px 54px }
  .poster { width: min(78%,42svh); justify-self: center }
  .brand { font-size: 18px; gap: 5px }
  .brand svg { width: 22px; height: 22px }
  .long { display: none }
  header { padding: 10px 0 }
  header button { font-size: 14px; gap: 6px }
  header .icon { width: 17px }
  .folio { font-size: 14px; padding-bottom: 10px }
  h1 { font-size: min(23vw,120px) }
}
@media (max-width: 355px) {
  .brand { font-size: 0; gap: 0 }
}
</style>
