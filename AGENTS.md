# AGENTS.md — Governança Obrigatória do Projeto DUOJIN

Este repositório contém o site oficial da **DUOJIN** (*"Na China já é amanhã."*).  
Qualquer agente de IA, desenvolvedor ou contribuição automatizada que atuar neste projeto está **estritamente vinculado** às regras abaixo.

---

## REGRA 1 — LEITURA E OBEDIÊNCIA INEGOCIÁVEL AO `design-system.md`

- **ANTES** de escrever, editar, refatorar ou estilizar qualquer arquivo de interface, componente, animação ou CSS neste repositório, você **DEVE obrigatoriamente ler integralmente o arquivo [`design-system.md`](./design-system.md)**.
- O arquivo `design-system.md` é a **única fonte da verdade visual** da DUOJIN.
- **É terminantemente proibido** introduzir qualquer cor hexadecimal, família tipográfica, escala de raio de borda, espaçamento arbitrário, gradiente, sombra ou estilo visual que não exista no `design-system.md` sem aprovação prévia e explícita do responsável pelo projeto.

---

## REGRA 2 — RESTRIÇÕES VISUAIS INVIOLÁVEIS

Ao criar ou modificar qualquer seção ou componente, valide cada item abaixo:

1. **Light Mode Nativo:** O fundo padrão do site é sempre `--nevoa` (`#F4F3F8`) com texto `--meia-noite` (`#14102B`). Nunca converta a página para dark mode global nem introduza fundos pretos puros (`#000000`).
2. **Proibição de Contraste Inválido:** **Nunca** use texto branco (`#FFFFFF`) sobre fundo Aurora (`#FF5526`) em botões, rótulos ou textos de leitura. Sobre `#FF5526`, use sempre `#14102B` (exceção única: o ideograma monumental `明天` em `#F4F3F8` dentro do Sol).
3. **Integridade do Símbolo (Sol Aurora + `明天`):**
   - Máximo de **1 sol visível por viewport/tela**.
   - **Zero contorno**, **zero degradê** (`#FF5526` puro).
   - **Jamais rotacione** o texto `明天` (`Noto Sans SC 900` é exclusivo para `明天`).
4. **Sombra Única:** Apenas o card flutuante de conversa WhatsApp no Hero pode usar `--sombra-conversa` (`0 40px 80px -30px rgba(20, 16, 43, 0.45)`). Outros cartões não recebem drop-shadows externas.
5. **Ordem Fixa da Barra de Preço:** Sempre mantenha a sequência exata: **Produto (`#FFFFFF`) → Frete (`#9B8CFF`) → Impostos (`#FFC2A8`) → Intermediação Duojin (`#FF5526`)**, sempre com nome e valor visíveis em `tabular-nums`.
6. **Foco Acessível:** Sempre preserve o anel de foco `3px solid #14102B` (`outline-offset: 3px`) sobre fundos claros/Aurora e `3px solid #FF5526` (`outline-offset: 3px`) sobre fundos Meia-noite.
7. **Tom de Voz:** Todo texto novo deve seguir a seção de Voz do `design-system.md` (direto, transparente, humano; zero exclamações promocionais exageradas ou clichês corporativos).

---

## REGRA 3 — PADRÃO DE ENGENHARIA, RESPONSIVIDADE E ANIMAÇÃO

Todo componente novo ou alterado deve manter o padrão de qualidade de estúdio (nível Awwwards) estabelecido no projeto:

- **Coreografia Bidirecional de Scroll:** Use a infraestrutura de scroll suave (`Lenis`) integrada a `Motion` (`useScroll` + `useTransform`) e/ou `GSAP ScrollTrigger` (`scrub`) para transições contínuas de entrada e saída entre seções — evite animações estáticas genéricas de "fade-in único e congelado".
- **Fluidez Real (60fps):** Anime exclusivamente propriedades compostas por GPU (`transform`, `opacity`, `clip-path`). Evite animações que causem *layout thrashing* (`width`, `height`, `top`, `left` em scroll contínuo).
- **Acessibilidade de Movimento:** Respeite `prefers-reduced-motion: reduce`, garantindo experiência limpa e totalmente funcional sem desconforto vestibular.
- **Responsividade Completa:** Todo layout e interação deve funcionar impecavelmente de `360px` (mobile) até `1920px+` (desktop widescreen), mantendo alvos de toque mínimos de `44px` (`56px` em botões primários) e sem overflow horizontal indesejado.
- **Integração de Componentes Externos (21st.dev, Motion Primitives, React Bits, etc.):** Ao adaptar qualquer padrão ou componente da comunidade, reescreva **100%** dos estilos usando os tokens oficiais de `design-system.md`. Nunca deixe tokens padrão de terceiros (ex: `slate-*`, `zinc-*`, `indigo-*`, `shadow-lg`, fontes `Inter`) vazarem para a interface.

---

## REGRA 4 — CHECKLIST ANTES DE CONCLUIR QUALQUER ALTERAÇÃO

Antes de finalizar qualquer tarefa neste repositório, confirme:
- [ ] Li `design-system.md` e todas as cores/fontes/raios/estados pertencem estritamente ao sistema.
- [ ] Nenhuma cor fora do Design System ou sombra indevida foi adicionada.
- [ ] O projeto compila sem erros de TypeScript (`npm run build`).
- [ ] A experiência foi verificada em desktop e mobile, com animações fluidas e acessibilidade de foco preservada.
