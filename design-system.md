# JIN · Sistema de design

Fonte de verdade para a identidade JIN e para a página de intermediação. A revisão integral solicitada no briefing substitui a paleta, a assinatura e os componentes visuais legados. O diagnóstico e o estudo das alternativas estão em [referencias.md](docs/referencias.md).

## Direção e experiência

O visitante quer decidir se vale a pena importar um produto. Mostrar a pergunta, um produto reconhecível e o caminho para falar com uma pessoa logo na abertura. Em seguida, explicar a pesquisa, a decisão, a conferência no galpão e a entrega. Dar espaço para comparar o custo total com um preço que o próprio visitante conhece.

A assinatura combina JIN em desenho geométrico compacto, vermelho plano e fotografia de estúdio. Repetir o ritmo de curvas do produto no recorte circular de fundo. Preservar respiro em torno das imagens, priorizar superfícies claras e contrastar blocos pelo tom e por linhas de 1 px. Sem gradientes, sombras projetadas ou vidro. O brilho e a textura pertencem às fotos. Imagens ilustrativas devem evitar logotipos, preços promocionais e alegações de procedência.

## Cores

Tokens primitivos e semânticos definidos em src/index.css. Usar var() nos componentes. O tema é claro em todos os dispositivos. Branco é a superfície dominante. O cinza separa os momentos do percurso. Vermelho indica marca, ação ou avanço. O azul identifica uma ação auxiliar.

| Primitivo | HEX | Semântica e emprego |
|---|---|---|
| red-500 | #FF0F23 | --brand em formas, foco de atenção, progresso e texto grande no branco |
| red-600 | #F30213 | --highlight em ênfase grande e detalhes de interação |
| red-700 | #DB001B | --brand-primary em CTA branco e texto de ação |
| red-800 | #B70018 | --brand-hover e --error |
| red-900 | #930014 | --brand-pressed |
| red-50 | #FFEFF1 | --brand-subtle para seleção clara |
| white | #FFFFFF | --background e texto inverso |
| gray-50 | #F5F6FA | --surface em seção ou controle |
| gray-100 | #F1F2F2 | --surface-secondary em controle secundário |
| gray-200 | #E4E5E9 | --divider entre itens |
| gray-300 | #D9D9D9 | --border em separações e botões com ícone contrastado |
| gray-500 | #888B94 | --control em limites de campo |
| gray-600 | #666666 | --muted em legenda |
| gray-700 | #505259 | --text-secondary em apoio |
| gray-950 | #1A1A1A | --text e --focus |
| blue | #1452CC | --accent em link auxiliar |
| green | #14613E | --success com frase de resultado favorável |
| ochre | #854700 | --warning com aviso textual |

O preto suave mede 17,40 para 1 sobre branco. Texto de apoio mede 7,80 e legenda 5,74. Branco em red-700 mede 5,21. Red-500 e red-600 medem 3,93 e 4,35 sobre branco, usar somente em figuras, ícones ou texto grande (24 px normal ou 19 px em negrito). Não usar cor isolada para comunicar resultados. Foco visível de 3 px sólidos com afastamento de 3 px, escuro em base clara e branco em base escura. Cores de composição de preço --cost-1 a --cost-4 seguem gray-950, gray-700, gray-500 e red-500 com legenda na mesma ordem.

## Tipografia

Geist variável local, subconjunto latino, licença OFL, fallback system-ui e sans-serif. Manter kerning nativo e acentos íntegros. Títulos em caixa de frase, com quebras orientadas por sentido. Tabular-nums nos relógios e valores. Valores em pt-BR, com R$, ponto de milhar, vírgula e duas casas decimais.

| Papel | Tamanho em px | Peso | Entrelinha | Tracking em em |
|---|---|---|---|---|
| Display | 44–112, fluido | 600–670 | 0,96–1 | −0,065 |
| H2 | 36–68 | 600 | 1,05 | −0,055 |
| H3 | 22–32 | 600 | 1,15 | −0,04 |
| Valor | 32–64 | 550–650 | 1,1–1,2 | 0 a −0,04 |
| Introdução | 17–21 | 400 | 1,5 | −0,015 |
| Corpo | 16–18 | 400–500 | 1,5–1,6 | −0,01 |
| Botão e navegação | 14–17 | 500–600 | 1,2–1,5 | −0,015 |
| Rótulo e legenda | 12–15 | 400–600 | 1,2–1,5 | 0 a 0,1 |

## Composição

Contêiner .wrap de até 1320 px, margens fluidas --gutter de 6vw com mínimo de 16 px e respeito às áreas seguras. Referência de 12 colunas, com dois grupos de 5 a 7 colunas em largura ampla. Uma coluna em celular. Começar em 320 px, revisar em 360–430, 768, 1024, 1280, 1440 e 1920. Reduzir complexidade em telas de pouca altura. Espaçamento em múltiplos de 4 px, de 4 a 64, --section fluido de 64 a 120 px. Divisores de 1 px, traços de 1,5–3 px. Raios --radius-sm de 8 px para controles, --radius de 16 px para imagens e painéis. Círculos para navegação por ícones, marcos e fundo de produto. Sem moldura em conteúdo editorial.

## Componentes

- Cabeçalho branco sticky com navegação curta, estado atual e progresso de leitura. Menu móvel em diálogo com fechamento por Escape e retorno do foco. Links internos por âncora. Logo e link de retorno vão ao início.
- WhatsApp é um link externo com destino centralizado. CTA de no mínimo 56 px, fundo primário com hover e pressionado próprios. Controles secundários e links de navegação com alvo de 44 px. Ícones Lucide ou vetores de marca com nome acessível no controle. Links de texto com seta ou sublinhado e feedback imediato.
- Galeria de exemplos manual. Setas, gesto horizontal e teclado. Mostrar posição e nome do produto. Carregar primeiro o item inicial. Manter espaço mesmo durante carregamento. Nenhuma tarefa depende de arrastar.
- Sequência de quatro etapas com marcos estáveis e linha animada. Fotografia contextual com legenda ilustrativa. Painel reservado ao orçamento. Ordem de produto, frete, impostos e intermediação JIN, com nome e valor sempre legíveis, total por soma e comparação opcional. Campo com rótulo permanente e erro textual. Não armazenar o preço digitado.
- FAQ permite várias perguntas abertas, com título e botão, estado expandido e conteúdo associado. Manter resposta legível sem movimento. Rodapé claro com links essenciais, contato, atribuição e retorno.
- Badges apenas para estado textual real. Tooltip complementar disponível por foco e ponteiro, dispensável por Escape. Não ocultar informação essencial. Carregamento deve reservar dimensões e manter rótulos. Desativado usa superfície secundária e texto de apoio. Não substituir informação ausente por dado inventado.

## Movimento

Usar Motion para React com useScroll e useTransform, Lenis para roda de precisão com toque nativo. Não duplicar ciclos de atualização. Progresso linear reversível em linha, recorte e parallax. Transform, opacity e clip-path no deslocamento contínuo. Parallax curto, sem mover os textos das etapas. Feedback em 140 ms, hover em 200 ms, interface em 280–320 ms, revelação em 480–720 ms. Curva --ease cubic-bezier(0.22, 1, 0.36, 1). Stagger discreto por posição, sem travar a leitura. No total, cada dígito tem janela própria e separadores fixos. Anunciar apenas o valor final. Em telas menores reduzir amplitude e duração de permanência. Com prefers-reduced-motion ativado, dispensar scroll suave e translações, mostrar conteúdo final imediatamente.

## Conteúdo

Tom direto, brasileiro e próximo. Preferir “Mande uma foto ou o nome do produto” e “Você decide se quer comprar”. Distinguir pesquisa, pagamento e aprovação do envio. Usar “orçamento” para a proposta da equipe e “simulação” para os custos ilustrativos. Distinguir prazo estimado do prazo contratual. Explicar que às vezes comprar no Brasil compensa. Evitar “economia garantida”, “entrega em tempo recorde”, urgência, superlativos, jargão fiscal e frases de efeito. Não criar políticas, alíquotas ou selos.

## Engenharia e validação

React, TypeScript estrito e Vite. Componentes por seção em src/components/sections, controles compartilhados em ui, conteúdo e contatos em src/content.ts, cálculo e formatação em lib. CSS global para tokens e estilos comuns, CSS de seção com classes específicas. Reutilizar comportamento, sem carregar bibliotecas inteiras por estilo. Manter dimensões e variantes WebP locais. Adiar imagens fora da abertura. Remover listeners, observadores e temporizadores no descarte. Não atualizar React por quadro.

Validar teclado, leitores de tela, foco desobstruído, orientação e contraste WCAG AA. Medir no build de produção, separar laboratório de campo e testar scroll em ambos os sentidos. Metas de campo no percentil 75 de LCP ≤ 2,5 s, INP ≤ 200 ms e CLS ≤ 0,1. Não inferir taxa de quadros a partir da frequência da tela. Executar npm run build antes da entrega.
