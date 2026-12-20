// Each atlas is a sheet of four original posters in reading order.
export const styles = [
  {
    title: 'Pulso', theme: 'Esportivo', cover: 0,
    alt: 'Corredor em movimento contra um fundo vermelho intenso.',
    direction: 'Use vermelho alaranjado, preto e branco quente. Combine um título condensado em itálico com uma fotografia de movimento em tela cheia. Alinhe a ação principal à direção do movimento e deixe as informações práticas em uma faixa de alto contraste.'
  },
  {
    title: 'Forma', theme: 'Editorial', cover: 2,
    alt: 'Capa de arquitetura com tipografia serifada e uma fachada de concreto curvo.',
    direction: 'Monte uma composição editorial assimétrica em tons de concreto, marfim e preto. Use títulos grandes com serifas finas, legendas discretas e fotografias em preto e branco. Alterne imagens amplas com colunas estreitas de texto, como em uma revista de arquitetura.'
  },
  {
    title: 'Pétala', theme: 'Orgânico', cover: 3,
    alt: 'Detalhe de uma flor vermelha sobre um fundo rosa.',
    direction: 'Use fundo rosa suave, textos em vinho profundo e detalhes fotográficos em escala macro. Contraponha títulos de curvas delicadas a um corpo de texto simples. Aproveite o espaço negativo das imagens para posicionar as ações sem cobrir o assunto principal.'
  },
  {
    title: 'Traço', theme: 'Experimental', cover: 7,
    alt: 'Pincelada preta sobre uma capa verde cítrica.',
    direction: 'Combine amarelo cítrico e preto com tipografia pesada de cartaz. Use uma pincelada expressiva como fio condutor entre as seções. Preserve uma grade clara para texto, navegação e botões. Deixe a textura apenas nas áreas de ilustração.'
  },
  {
    title: 'Cromo', theme: 'Futurista', cover: 4,
    alt: 'Escultura de metal polido contra fundo preto.',
    direction: 'Crie uma interface preta com texto branco e superfícies de metal polido. Destaque o produto com luz lateral, reflexos prateados e bastante espaço livre. Restrinja o movimento aos reflexos do objeto e mantenha os controles estáveis e legíveis.'
  },
  {
    title: 'Serra', theme: 'Natural', cover: 5,
    alt: 'Paisagem alpina em azul e verde, com um caminhante de vermelho.',
    direction: 'Dê protagonismo à fotografia de paisagem, com azul do céu, verde de mata e tons de pedra. Use títulos amplos sem serifa, margens generosas e uma única cor quente para a ação principal. Reposicione o texto em telas estreitas para preservar o ponto focal da imagem.'
  },
  {
    title: 'Foco', theme: 'Minimalista', cover: 6,
    alt: 'Retrato monocromático de perfil com óculos escuros.',
    direction: 'Trabalhe em preto e branco, com fotografia de moda em enquadramento fechado e um ponto focal por tela. Use uma grotesca de peso médio para títulos e legendas pequenas com bom contraste. Organize o conteúdo com alinhamento e espaço livre, sem caixas decorativas.'
  },
  {
    title: 'Órbita', theme: 'Geométrico', cover: 1,
    alt: 'Linhas brancas se torcem em espiral sobre um fundo azul ultramarino.',
    direction: 'Use azul ultramarino e branco quente em grandes áreas. Organize o conteúdo em uma grade suíça, com títulos geométricos e alinhamentos rigorosos. Explore curvas de linhas paralelas nas transições entre imagens, mantendo a leitura e a navegação sobre fundos sólidos.'
  }
]

export function promptFor(style) {
  return 'Use a Craft UI para criar o layout deste projeto em estilo ' +
    style.theme.toLowerCase() + '. ' + style.direction +
    ' Use o conteúdo real do projeto, respeite a stack e os fluxos existentes e valide o resultado no celular e no desktop, incluindo a opção de movimento reduzido.'
}
