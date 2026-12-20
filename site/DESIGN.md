# Craft UI · galeria

## Contrato

A pessoa desenvolvedora escolhe um estilo, copia um pedido para o agente e instala a skill. A ordem segue a prioridade confirmada pelo usuário. Conteúdo, compatibilidade e comando vêm do [README](../README.md). A galeria apresenta oito estudos originais, cada um com uma explicação de como levar sua linguagem para a interface.

| Região | Composição e ação | Origem |
| --- | --- | --- |
| Navegação | Marca, âncoras, GitHub e acesso direto à instalação | Barra em cápsula e ação escura da [Premotio](https://premotio.com/), com a marca da demonstração da Craft UI |
| Galeria | Título editorial, leque de capas, controle anterior e próximo e acesso ao pedido de cada estilo | A cena de imagens em perspectiva da Premotio torna visível a escolha da referência. O leque é navegável e o texto permanece legível durante o movimento. |
| Como funciona | Etapas em sequência, do pedido ao teste no projeto | Fluxo real da skill. As instruções usam o estilo escolhido como ponto de partida. |
| Instalação | Comando copiável, agentes compatíveis e documentação | README da Craft UI. Sem contas, preços ou comprovação inventada. |

O fundo quase branco, a tipografia preta em grande escala, as margens abertas e os controles arredondados vêm da Premotio. A linguagem de catálogo de arte inspira o contraste da grotesca com o itálico editorial e as sombras de papel. As imagens concentram a cor. O espaçamento usa múltiplos de 4 px e separadores de 1 px.

A abertura organiza as capas em arco. O arraste e as setas mudam a capa central. Um clique em qualquer capa abre seu estilo. GSAP controla a posição e a rotação com desaceleração curta. O efeito deve preservar a ordem, adaptar-se à largura e ficar estático com movimento reduzido.

Implementação em Vue, com assets incorporados no HTML de distribuição. A galeria funciona localmente. Conferir navegação, foco, toque, comandos, console, movimento reduzido e larguras de 390, 768 e 1440 px no navegador.

## Movimento da galeria

Na [AUGE Experience](https://auge-xp.com/), o fluxo de imagens responde à rolagem, inclina com a velocidade e mostra uma etiqueta de ação sob o cursor. Na Craft UI, esses comportamentos se aplicam à exploração das capas. O site continua com rolagem vertical para que instruções e instalação permaneçam acessíveis.

- O mouse desloca a imagem e a tipografia como uma superfície de água. A direção e a velocidade do gesto alimentam a distorção, que se dissipa ao parar. A etiqueta amarela acompanha o ponteiro sem deformar. O rastro nunca captura eventos.
- No percurso para [Maison AUGE](https://auge-xp.com/works/maison-auge), a imagem encolhe em direção ao centro, uma cortina amarela sobe em arco e o título aparece antes da página. Adaptar a sequência sem espera de carregamento. A página de cada estilo tem endereço próprio em fragmento, capa, prompt copiável e retorno à posição da galeria.
- A rolagem transforma o leque em uma sequência de capas, com inclinação transitória. O retorno recompõe o leque e preserva o estilo selecionado. A transição não prende a página.
- As setas, o arraste e os cliques têm prioridade. Pausar a distorção fora da galeria. No toque, manter rolagem nativa. Com movimento reduzido, trocar de página imediatamente e desativar rastro, inércia e transformações de rolagem.
