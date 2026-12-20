<div align="center">

# Craft UI

**Transforme referências visuais em interfaces com o conteúdo e a tecnologia do seu projeto.**

[**Abrir a demonstração interativa**](https://fast4gc.github.io/craft-ui/) · [Explorar o estilo Forma](https://fast4gc.github.io/craft-ui/#/estilos/forma) · [Código da galeria](site/)

[![Galeria da Craft UI com distorção líquida e transição para a página de um estilo](site/preview.webp)](https://fast4gc.github.io/craft-ui/)

```sh
npx skills add Fast4gc/craft-ui
```

![license](https://img.shields.io/badge/license-MIT-blue)
![format](https://img.shields.io/badge/format-Agent%20Skill%20(SKILL.md)-6f42c1)
![agents](https://img.shields.io/badge/agents-Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Trae%20%C2%B7%20Cursor%20%C2%B7%20Gemini%20%C2%B7%20%2B5-111)

</div>

---

## O que ela faz

Você manda uma referência (print, pin, imagem) e pede "faz nesse estilo" — ou só aponta o site em produção e pede para consertar a landing. A skill não copia pixels: extrai o **sistema de estilo** da imagem (paleta, tipografia, raios, sombras, densidade, grid, motion) e reconstrói com o **seu** conteúdo.

Antes de escrever qualquer linha de código, ela roda **três agentes de descoberta**: um entende o site em produção, outro decodifica o pedido e busca/analisa referências, e o terceiro decide quais skills extras usar e o quanto falar. O resultado é um **Design Contract** — estrutura, conteúdo real e tokens com origem — que trava o layout e impede o resultado genérico ("feito por IA").

| Categoria | Entrega |
|---|---|
| `saas-app` | Telas de aplicativo SaaS com shell, navegação e estados reais |
| `crm-dashboard` | Dashboards de CRM/admin legíveis "num relance": pipeline, tabelas, status |
| `landing-page` | Landing pages com hero, seções e CTA seguindo a estrutura da referência |
| `figma-effects` | Glass, blur, sombras em camadas, gradiente, grain e glow em CSS/SVG |
| `gsap-motion` | Entradas, scroll reveal, pin, marquee, botão magnético, contadores |
| `logo-splash` | Tela de abertura com a sua marca, curta, pulável e com handoff limpo |

### Demonstração principal

A [galeria interativa](https://fast4gc.github.io/craft-ui/) apresenta oito estilos com prompts prontos para adaptar ao seu projeto. Passe o mouse sobre as capas para experimentar a distorção líquida. Arraste ou use as setas para explorar. Clique em qualquer capa para abrir a página do estilo e copiar o prompt. Use **Galeria**, o botão de voltar do navegador ou Esc para retornar.

Cada estilo tem um endereço próprio, como `#/estilos/forma`. A opção de movimento reduzido do sistema desativa o rastro e a transição de página.

Na pasta `site`, execute `npm ci` e `npm run dev` para trabalhar no site. O comando `npm run build` gera `site/dist/index.html` com Vue, GSAP, fontes e capas incorporados. O arquivo abre sem servidor. Os textos e a ordem da galeria ficam em [styles.js](site/src/styles.js).

Para atualizar a demonstração no GitHub Pages, execute `npm run build:pages` na pasta `site` e inclua `docs/index.html` no commit da `main`.

### Exemplo anterior

Abra [a demonstração da Craft UI](examples/craft-ui/index.html) no navegador. O [roteiro de teste](examples/craft-ui/README.md) mostra como comparar o resultado com as referências. A skill consulta os [estudos de Vault, InkPay e Ethiack](skills/craft-ui/references/interactive-landings.md) em pedidos de landing pages nesse estilo.

### Orquestração e escolha da stack

A `craft-ui` coordena a descoberta, distribui a implementação por arquivos e integra o trabalho. Você pode indicar só o objetivo, o escopo e a referência. A skill escolhe as ferramentas disponíveis para cada etapa e revisa o resultado.

| Pedido | Como a skill deve agir |
| --- | --- |
| Novo sistema web com stack em aberto | Recomendar Vue + Express e explicar qual parte precisa de servidor. Usar Express apenas quando houver trabalho de backend no escopo. |
| Projeto com React ou outra tecnologia escolhida | Seguir a escolha e aproveitar a API existente. |
| Atualizar só o layout em Laravel/PHP | Rastrear a rota até Blade, Livewire ou Inertia. Editar as views ou os componentes reais e manter rotas, autenticação, validação e dados. |
| Protótipo HTML offline | Entregar o arquivo autocontido. |

**Exemplo de projeto novo**

> Use a craft-ui para orquestrar meu portfólio com a fluidez da https://premotio.com/. Use os trabalhos da pasta de projetos e recomende a stack. Confira o resultado no celular.

**Exemplo de alteração de layout**

> Use a craft-ui para atualizar apenas o layout de /pedidos no Laravel. Mantenha os filtros e o formulário. Quero a tipografia e a fluidez da Premotio.

Consulte as [decisões de stack](skills/craft-ui/references/web-stack.md), o [estudo de movimento da Premotio](skills/craft-ui/references/motion-and-effects.md#premotio) e as [regras de delegação](skills/craft-ui/references/agents.md#delivery).

### Fluxo

```
pedido do usuário + URL do site + referências
        │
        ├─► Agente A: site em produção ─► SITE CONTEXT BRIEF
        ├─► Agente B: pedido + referências ─► REQUEST BRIEF + STYLE DNA
        └─► Agente C: router de skills/economia ─► ROUTING DECISION
        │
        ▼
DESIGN CONTRACT (gate: sem código antes dele)
        ▼
plano (tokens + wireframe) ─► código ─► screenshot e comparação ─► ajustes
```

1. **Descoberta (3 agentes, em paralelo quando possível):** A lê o site em produção e o repo; B entende o pedido, busca referências quando não vieram nenhuma e escreve o Style DNA só do que realmente viu; C escolhe o mínimo de skills extras e define `terse` ou `full`.
2. **Design Contract:** fusão dos três briefs. Cada seção tem um trabalho, uma origem e conteúdo real; cada token cita sua fonte. Se faltar informação, a skill pergunta — nunca inventa.
3. **Plano:** tokens (cor, tipo, raio, sombra, easing) e wireframe antes de qualquer componente.
4. **Implementação.** A Craft UI define responsáveis pelos arquivos, coordena layout e animações, integra e testa. Preserva o framework existente e centraliza os tokens no sistema de tema do projeto.
5. **Verificação:** compara o app real com a referência e corrige as maiores diferenças primeiro. Na web, verifica 1440 / 768 / 390; em apps, verifica tamanhos suportados, escala de tela/texto, foco, estados e interações.

### Apps em Python, Rust e outras stacks

A skill identifica o framework e sua versão antes de estilizar: PySide/PyQt, Tkinter/ttk, CustomTkinter, Kivy, Flet, Streamlit, Gradio e NiceGUI em Python; egui/eframe, Iced, Slint, GTK, Tauri/Wry e Ratatui em Rust. Também orienta a adaptação a SwiftUI, Compose, Flutter, WPF/WinUI, Avalonia e JavaFX pelo sistema de temas existente.

Python ou Rust não determinam a interface: um app pode usar widgets nativos, navegador, WebView ou terminal. A skill preserva callbacks e lógica do projeto, adapta temas e estados ao renderer e valida a superfície entregue. O guia [app-styling.md](skills/craft-ui/references/app-styling.md) contém o roteamento e as verificações.

Exemplos: “Estilize meu app PySide6 com esta referência, mantendo os sinais e slots”; “Melhore a hierarquia visual do meu app Rust com egui”; “Aplique este tema ao meu Tauri sem mudar os comandos Rust”.

### Os três agentes

| Agente | O que ele responde | Entrega |
|---|---|---|
| **A — Produção** | Quem é o produto, para quem, o que diz hoje, qual é a ação principal e quais tokens já existem | `SITE CONTEXT BRIEF` (meta de 80 palavras) |
| **B — Pedido e referência** | O que o usuário realmente quer, o que está fora de escopo, e como é a referência vista | `REQUEST BRIEF + STYLE DNA` (meta de 60 palavras + mapa por região e até 20 de síntese por referência) |
| **C — Router e economia** | Quais skills usar (e quais omissões afetam a entrega) e se a resposta será curta ou completa | `ROUTING DECISION` (meta de 35 palavras) |

Especificações, schemas e orçamento de palavras: `skills/craft-ui/references/agents.md`. Sem ferramenta de subagent, os três passos rodam sequencialmente no próprio agente, com os mesmos cabeçalhos.

### Economia de tokens

A skill reaproveita capturas, limita a saída das ferramentas e registra decisões, arquivos, testes e próximo passo em sessões longas. Quando o usuário pede compactação por tempo sem indicar um intervalo, a skill verifica essa necessidade nas transições de etapa, aproximadamente a cada 20 minutos de trabalho. Usa a compactação nativa se o ambiente permitir. Nos demais casos, mantém um resumo de continuidade.

A economia é uma decisão do agente C, não um atalho que pula contexto:

- `terse` é o padrão caveman. Resposta final em 1–3 linhas, meta de 35 palavras. Entrega, evidência e verificação. Bloqueios aparecem quando existem.
- `full`, quando o usuário pede detalhes: explicação completa, traits da referência citados e até 3 rodadas de verificação.
- Só os arquivos de referência necessários são lidos; `discovery: lite` vale apenas para ajustes minúsculos em código existente, nunca para uma página nova — e mesmo assim o Design Contract encurta, nunca desaparece.

### Anti-cópia de padrão

`skills/craft-ui/references/pattern-transfer.md` ataca o erro mais caro: a skill ver um hero com glow lateral + grade de pontos + dock flutuante e replicar isso em qualquer produto. Agora **tokens de estilo são portáveis; composição não**. Cada padrão admitido entra no Design Contract com evidência do produto (agente A) **e** do pedido (agente B) — se o layout serviria para uma padaria ou um escritório de advocacia, ele é rejeitado.

### Anti "feito por IA"

`skills/craft-ui/references/anti-ai-slop.md` ataca os sintomas que geram o layout errado: faixa vazia no meio da página, pilha aleatória de seções, texto placeholder, gradientes padrão, cards todos iguais, fade-up em tudo, idioma errado e páginas longas sem conteúdo. Regra rápida: para cada seção, diga **qual pergunta ela responde, de onde veio e que conteúdo real contém** — se não der, ela é cortada antes do código.

### Polir um site que já existe

Quando o pedido é "essa landing está amadora", a skill não reconstrói: ela segue `skills/craft-ui/references/polish-existing-site.md`. O fluxo é **aditivo** (respeita alterações não commitadas), começa com screenshots antes/depois em 1440/768/390 e ataca sinais concretos: micro-tipografia, ritmo de seções apertado, hierarquia fraca e estados de carregamento/vazio/erro crus. A verificação usa os comandos do próprio projeto (build + testes) antes de declarar entrega.

### Padrão profissional

`skills/craft-ui/references/quality-bar.md` é o definition of done: conteúdo real, fidelidade visual, responsividade em 1440/768/390, base WCAG AA (contraste, foco, semântica, reduced motion), performance/robustez e handoff limpo. O protocolo de verificação usa screenshots de página inteira — é assim que uma faixa vazia aparece. Vale para modo `terse` e `full`; a economia muda o quanto se fala, nunca o que é aceitável entregar.

## Instalação

### Opção 1: `npx skills` (mais simples, vários agentes)

```bash
npx skills add Fast4gc/craft-ui
# só alguns agentes, no escopo do usuário:
npx skills add Fast4gc/craft-ui -g -a claude-code -a codex
```

### Opção 2: instalador do repositório

**macOS / Linux**
```bash
git clone https://github.com/Fast4gc/craft-ui.git && cd craft-ui
./install.sh                         # todos os agentes detectados
./install.sh -a claude,codex,trae    # agentes específicos
./install.sh -p -a trae              # só no projeto atual
./install.sh --link                  # symlink: atualiza com git pull
```

Sem clonar:
```bash
curl -fsSL https://raw.githubusercontent.com/Fast4gc/craft-ui/main/install.sh | bash -s -- -a claude
```

**Windows (PowerShell)**
```powershell
git clone https://github.com/Fast4gc/craft-ui.git; cd craft-ui
.\install.ps1                              # agentes detectados
.\install.ps1 -Agent claude,codex,trae
.\install.ps1 -Project -Agent trae
```

### Opção 3: plugin do Claude Code
```
/plugin marketplace add Fast4gc/craft-ui
/plugin install craft-ui@craft-ui
```

### Opção 4: manual ou importar arquivo
Copie `skills/craft-ui/` para a pasta de skills do seu agente (tabela abaixo). No **Trae**, também dá para importar `craft-ui.skill` (gerado com `./scripts/package.sh` ou baixado em Releases), que é um zip com `SKILL.md` na raiz.

### Agentes suportados

| Agente | Pasta do usuário | Pasta do projeto |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.codex/skills/` | `.agents/skills/` |
| Trae | `~/.trae/skills/` | `.trae/skills/` |
| Cursor | `~/.cursor/skills/` | `.cursor/skills/` |
| Gemini CLI | `~/.gemini/skills/` | `.gemini/skills/` |
| Antigravity | `~/.gemini/antigravity/skills/` | `.agent/skills/` |
| OpenCode | `~/.config/opencode/skills/` | `.opencode/skills/` |
| Kiro | `~/.kiro/skills/` | `.kiro/skills/` |
| GitHub Copilot | `~/.copilot/skills/` | `.github/skills/` |
| Cline | `~/.cline/skills/` | `.cline/skills/` |
| Universal | `~/.agents/skills/` | `.agents/skills/` |

> Os agentes mudam esses caminhos com frequência. Se o seu não carregar a skill, confira a documentação dele e use `./install.sh --path <pasta>`. Depois de instalar, reinicie o agente ou abra uma nova sessão.

## Como usar

Anexe a imagem de referência e peça em linguagem natural:

```
Faz um dashboard de CRM nesse estilo [imagem]
Landing page para um app de notas: estrutura da ref 1, cores da ref 3
Splash do logo no estilo dessa ref, entrando no hero com GSAP
Aplica esse efeito de vidro nos cards do meu painel
Olha o site em produção em https://minhaempresa.com.br e conserta essa landing [print]
```

Também dá para invocar direto: `/craft-ui` (Claude Code) ou "use a skill craft-ui" (Codex e outros).

## Skills que se combinam com ela

O agente C decide **por execução** quais destas skills usar e quais pular (com motivo). A `craft-ui` tem fallback embutido quando não estão instaladas.

| Fase | Skill | Instalar |
|---|---|---|
| Direção e polimento | [Impeccable](https://github.com/pbakaus/impeccable) | `npx skills add pbakaus/impeccable --skill impeccable -g -y` |
| Motion e microinterações | [emil-design-eng](https://github.com/emilkowalski/skills) | `npx skills add emilkowalski/skills --skill emil-design-eng` |
| Rebuild 3D a partir de imagem | [img2threejs](https://github.com/hoainho/img2threejs) | `npx --yes img2threejs@latest install` |
| Código enxuto | [ponytail](https://github.com/DietrichGebert/ponytail) | `claude plugin marketplace add DietrichGebert/ponytail` |
| Economia de contexto | [TokenEconomizer](https://github.com/microsoft/TokenEconomizer/blob/main/plugin/README.md) | Usado quando o plugin está ativo no ambiente |
| Animação coordenada | GSAP e ScrollTrigger | Priorizar a instalação do projeto e o pipeline de assets existente |
| Verificação visual | Chrome DevTools MCP | Usar outro navegador automatizado se necessário |
| Revisão final | `no-slop-ui` | Se indisponível, aplicar a [revisão integrada](skills/craft-ui/references/anti-ai-slop.md) |

## Atualizar e remover

```bash
git pull && ./install.sh                  # atualizar (ou use --link uma vez)
./install.sh --uninstall -a all           # remover
npx skills update                         # se instalou via npx skills
```

## Estrutura

```
craft-ui/
├── skills/craft-ui/
│   ├── SKILL.md                      # fluxo, gate do Design Contract e orquestração
│   ├── references/
│   │   ├── agents.md                 # 3 agentes: schemas, orçamento, prompts
│   │   ├── design-contract.md        # template de fusão + gate antes do código
│   │   ├── anti-ai-slop.md           # sintomas e correções do layout genérico
│   │   ├── quality-bar.md            # definition of done profissional + verificação
│   │   ├── polish-existing-site.md   # fluxo aditivo para melhorar layout já publicado
│   │   ├── pattern-transfer.md       # impede copiar o hero da referência sem contexto
│   │   ├── categories.md             # baseline por categoria + slots de Style DNA
│   │   ├── style-dna.md              # como ler uma referência (exige evidência)
│   │   └── motion-and-effects.md     # efeitos Figma em CSS, GSAP e splash
│   └── assets/refs.json              # links das referências
├── install.sh · install.ps1          # instaladores
├── scripts/package.sh                # gera dist/craft-ui.skill
└── .claude-plugin/                   # manifest do plugin do Claude Code
```

## Contribuindo com referências

As seções **Reference DNA** em `references/categories.md` começam vazias de propósito: só devem ser preenchidas a partir de imagens realmente analisadas. Abra um PR com o DNA preenchido seguindo o template de `references/style-dna.md`. Não inclua imagens ou assets de terceiros no repositório, apenas links e descrições do estilo.

## Aviso sobre referências

Muitas referências do Pinterest apontam para UI kits comerciais. A skill foi escrita para recriar **padrões e estilo**, não logos, ilustrações, marcas ou textos de terceiros.

## Licença

[MIT](LICENSE)
