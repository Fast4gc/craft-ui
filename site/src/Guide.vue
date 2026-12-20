<script setup>
import { onUnmounted, ref } from 'vue'

defineProps({ styleName: { type: String, required: true } })
defineEmits(['open-style'])

const steps = [
  {
    title: 'Prepare o prompt',
    text: 'Copie o prompt do estilo escolhido e cole no seu agente de código. Diga qual tela quer mudar e quais partes precisam continuar funcionando.',
  },
  {
    title: 'Defina o que vem da referência',
    text: 'Você pode manter a estrutura da página e usar só as cores e a tipografia da referência. Antes de escrever código, a Craft UI compara o pedido com os componentes do projeto e registra essas escolhas.',
  },
  {
    title: 'Confira a interface no projeto',
    text: 'A skill aplica o estilo nos componentes existentes e verifica a página em larguras de 390, 768 e 1440 pixels. Peça ao agente as capturas de tela e o resultado dos testes de navegação por teclado.',
  },
]

const command = 'npx skills add Fast4gc/craft-ui'
const snippet = ref(null)
const result = ref('')
let reset

async function copyCommand() {
  clearTimeout(reset)
  try {
    await navigator.clipboard.writeText(command)
  } catch {
    const selection = window.getSelection()
    selection?.selectAllChildren(snippet.value)
    try {
      if (!selection || !document.execCommand('copy')) throw new Error()
      selection.removeAllRanges()
    } catch {
      result.value = 'manual'
      return
    }
  }
  result.value = 'copied'
  reset = setTimeout(() => { result.value = '' }, 3000)
}

onUnmounted(() => clearTimeout(reset))
</script>

<template>
  <section id="como-funciona" aria-labelledby="guide-title">
    <div class="wrap guide-grid">
      <h2 id="guide-title">Como <em>funciona</em></h2>
      <div class="steps">
        <details v-for="(step, i) in steps" :key="step.title" name="craft-guide" :open="i === 0">
          <summary>
            <span aria-hidden="true">0{{ i + 1 }}</span>
            {{ step.title }}
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
              <path d="M3 12h18" />
              <path class="vertical" d="M12 3v18" />
            </svg>
          </summary>
          <div class="description">
            <p>{{ step.text }}</p>
            <template v-if="i === 0">
              <blockquote>“Aplique esse estilo à página de pedidos. Mantenha os filtros e o formulário.”</blockquote>
              <button class="text-link" type="button" @click="$emit('open-style')">
                Ver prompt de {{ styleName }}
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
                  <path d="M3 12h17m-7-7 7 7-7 7" />
                </svg>
              </button>
            </template>
          </div>
        </details>
      </div>
    </div>
  </section>

  <section id="instalacao" aria-labelledby="install-title">
    <div class="wrap guide-grid">
      <h2 id="install-title">Instalação</h2>
      <div class="install">
        <p>No terminal do projeto, execute o comando e escolha seu agente de código.</p>
        <div class="command">
          <code ref="snippet">{{ command }}</code>
          <button type="button" aria-label="Copiar comando de instalação" @click="copyCommand">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
              <path v-if="result === 'copied'" d="m4 12 5 5L20 6" />
              <g v-else>
                <rect x="8" y="8" width="13" height="13" rx="2" />
                <path d="M15 5V3H3v12h2" />
              </g>
            </svg>
            {{ result === 'copied' ? 'Copiado' : 'Copiar' }}
          </button>
        </div>
        <div role="status">
          <span v-if="result === 'copied'" class="sr-only">Comando copiado.</span>
          <p v-if="result === 'manual'">A cópia automática falhou. Copie o comando manualmente pelo menu do navegador.</p>
        </div>
        <p class="compatibility">Funciona com Codex, Claude Code, Cursor, Trae, Gemini CLI e outros agentes. Após a instalação, abra uma nova sessão.</p>
        <a class="text-link" href="https://github.com/Fast4gc/craft-ui#instalação">
          Ler a documentação
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
section {
  color: var(--ink);
  background: var(--paper);
  font-family: var(--sans);
  scroll-margin-top: 72px;
}
.guide-grid {
  display: grid;
  grid-template-columns: 40% minmax(0, 1fr);
  gap: 4%;
  padding-block: clamp(80px, 9vw, 160px);
}
#como-funciona .guide-grid { border-top: 1px solid var(--line); }
h2, p, blockquote { margin: 0; }
h2 {
  font: 500 clamp(52px, 6.6vw, 112px)/1 var(--sans);
  letter-spacing: -.065em;
}
h2 em {
  display: block;
  font: italic 400 1.08em/1 var(--serif);
  letter-spacing: -.055em;
}
.steps {
  --number: clamp(44px, 5vw, 88px);
  border-bottom: 1px solid var(--line);
}
details { border-top: 1px solid var(--line); }
summary {
  display: grid;
  grid-template-columns: var(--number) 1fr 24px;
  align-items: center;
  padding-block: 28px;
  font-size: clamp(22px, 2.1vw, 36px);
  font-weight: 500;
  letter-spacing: -.04em;
  list-style: none;
  cursor: pointer;
}
summary::-webkit-details-marker { display: none; }
summary span {
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
  color: var(--muted);
}
svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  flex: none;
}
summary svg { transition: transform .28s var(--ease) }
details[open] summary svg { transform: rotate(180deg) }
details[open] .vertical { opacity: 0 }
@supports (interpolate-size: allow-keywords) {
  details { interpolate-size: allow-keywords }
  details::details-content {
    height: 0;
    overflow: clip;
    transition: height .34s var(--ease), content-visibility .34s allow-discrete;
  }
  details[open]::details-content { height: auto }
}
.description {
  margin-inline: var(--number) 32px;
  padding-bottom: 28px;
}
p {
  max-width: 56ch;
  font-size: clamp(17px, 1.35vw, 22px);
  line-height: 1.5;
  letter-spacing: -.015em;
  text-wrap: pretty;
}
.description p { color: var(--muted); }
blockquote {
  margin-top: 24px;
  font: italic 400 clamp(24px, 2vw, 36px)/1.18 var(--serif);
  letter-spacing: -.025em;
}
button, .text-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0;
  color: inherit;
  font: 500 17px/1.25 var(--sans);
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
}
.text-link {
  margin-top: 16px;
  text-decoration: underline;
  text-underline-offset: 5px;
}
.text-link:hover { text-decoration-thickness: 2px; }
:is(button, a, summary):focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 4px;
}
#instalacao {
  color: var(--paper);
  background: var(--ink);
}
.command {
  display: flex;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  border-block: 1px solid var(--muted);
  margin-block: 28px;
  padding-block: 24px;
}
code {
  font: 400 clamp(15px, 1.55vw, 26px)/1.5 ui-monospace, monospace;
  user-select: all;
  overflow-wrap: anywhere;
}
.command button {
  width: 128px;
  background: var(--paper);
  color: var(--ink);
  border-radius: 100px;
}
.command button:hover { background: var(--line); }
.command button:focus-visible { outline-color: var(--paper); }
.compatibility { color: var(--line); }
[role="status"] p { margin-bottom: 20px; }
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  overflow: hidden;
}
@media (max-width: 900px) {
  .guide-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-block: 72px;
  }
  h2 { font-size: clamp(44px, 11vw, 80px); }
  h2 em { display: inline; }
}
@media (max-width: 600px) {
  .steps { --number: 36px; }
  summary { padding-block: 24px; }
  summary span { font-size: 14px; }
  .description { margin-right: 0; }
  .command button { width: 100%; }
}
</style>
