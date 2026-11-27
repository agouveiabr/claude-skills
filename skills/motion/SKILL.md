---
name: motion
description: "Criar animações web fluidas e leves: sites-experiência (convite, landing, portfólio, storytelling com envelope, cartas, troca de cenas), transições de página, scroll animado e microinterações. Use quando o pedido envolver animar, dar movimento, deixar fluido, transição, scroll animado, efeito de abrir/virar, ou quando uma animação estiver travando. Prioridade: leve e 60fps, inclusive em celular fraco."
argument-hint: "[o que animar] | auditar <caminho>"
---
Crie ou corrija motion para web com duas prioridades, nesta ordem: **fluido (60fps em celular fraco)** e **leve**. Bonito vem depois e nunca às custas delas.

Junta o melhor de: emil-design-eng (decisão, curvas, springs), impeccable/animate (propósito, orçamento), Apple (interrupção, gestos), GSAP oficial (timelines, ScrollTrigger), mthines/animations (escada de ferramentas, tempos), Emil animation-performance e ibelick fixing-motion-performance (diagnóstico). Conflitos entre elas estão resolvidos abaixo; siga estas escolhas.

## 0. Antes de animar: roteiro
Para site-experiência (convite, storytelling), escreva antes um **roteiro de cenas** em `docs/motion.md` e espere o ok:
| Cena | Gatilho (clique, scroll, auto, tempo) | O que move | Duração | Pode interromper? | Versão reduced-motion |
Cada movimento precisa de um trabalho: mostrar estado, dar continuidade entre cenas, guiar o olhar ou responder a uma ação. Sem trabalho, não anima.

## 1. Público e aparelho alvo
- Convite e site pessoal abrem **no celular, muitas vezes dentro do navegador do WhatsApp/Instagram**, em Android médio. Teste em 375px e com CPU 4× mais lenta (DevTools) antes de chamar de pronto.
- Primeira tela precisa aparecer rápido mesmo antes do JS: conteúdo visível sem JS, animação como camada por cima.

## 2. Escada de ferramentas (use o degrau mais baixo que resolve)
1. **CSS** (`transition`, `@keyframes`, `animation-timeline: scroll()/view()` com fallback): estados, hovers, reveals simples. 0 KB.
2. **View Transitions API**: troca de página/cena (“mudando página”). Nativo; sem suporte, troca instantânea.
3. **WAAPI** (`element.animate()`): sequência programática e interrupção sem biblioteca. 0 KB.
4. **Motion** (`motion` / `motion/react`, `animate()` mini ~3 KB): springs e gestos. Não usar o pacote antigo `framer-motion`.
5. **GSAP** (~25 KB core; ScrollTrigger à parte): coreografia longa com timeline, scroll com pin/scrub, SplitText.
- **Uma biblioteca JS por projeto.** Não misturar Motion e GSAP. Não trocar a do projeto sem pedir.
- Three.js/WebGL/shaders: só se a cena principal depende disso; carregar com `import()` depois da primeira tela, com imagem/vídeo no lugar enquanto carrega.

## 3. O que pode animar
- **Só `transform` (translate, scale, rotate) e `opacity`.** Em GSAP: `x`, `y`, `scale`, `rotation`, `autoAlpha` (esconde e tira o clique no 0).
- Nunca `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow` animado. Mudança de layout → FLIP (Motion `layout`, GSAP Flip).
- `filter: blur()` animado: ≤ 8px e curto. Blur estático de fundo pode ser maior.
- Nunca `transition: all`; liste as propriedades.
- `will-change`: por padrão, não usar. Fixo em vários elementos grandes gasta memória (camadas); ligado no início da animação causa tranco no primeiro quadro (a camada é criada ali). Só se houver um tranco medido: ligar num gatilho anterior ao movimento (hover, pointerdown) e remover ao terminar. Animações CSS e scroll-driven já são promovidas pelo navegador.
- Imagens da primeira tela: `fetchpriority="high"` nos `<img>` visíveis de cara; `<link rel="preload">` só para imagem que vem de CSS (`background-image`) e não está em nenhum `<img>`.
- Não animar variável CSS que alimenta transform/opacity de vários filhos.
- Valores por quadro (cursor, arraste): GSAP `quickTo` ou escrever em `ref.current.style`; nunca estado do React a cada quadro.

## 4. Tempo e curva
| Tipo | Duração |
|---|---|
| Toque/press, hover | 100–160ms |
| Troca de estado, toggle | 150–250ms |
| Abrir card, modal, painel | 200–350ms |
| Reveal de seção | 250–450ms |
| Cena focal (envelope abrindo, carta subindo) | 500–900ms, dividida em etapas encadeadas |
- **Saída ~30% mais rápida que a entrada.**
- Curva padrão de entrada/chegada: `cubic-bezier(0.23, 1, 0.32, 1)` (GSAP: `power3.out`). Mover na tela: `cubic-bezier(0.77, 0, 0.175, 1)`. Nunca `ease-in` em UI; `linear` só para movimento contínuo e scroll falso-horizontal.
- Springs: padrão `bounce: 0` (`{ type: "spring", duration: 0.4, bounce: 0 }`); bounce 0.1–0.2 só após gesto com impulso.
- Stagger: 30–80ms entre itens; use `stagger`/timeline, não delays manuais.
- Entrar de `scale` ≥ 0.9 com opacity; nunca de `scale(0)`.

## 5. Interrupção e gestos
- Toda animação disparada pelo usuário pode ser interrompida: anime **a partir do valor atual na tela**, não do alvo (WAAPI, Motion e GSAP fazem isso; CSS transition também).
- Arraste: segue o dedo 1:1 (`setPointerCapture`), ao soltar usa a velocidade para decidir o destino; feedback já no pointer-down.
- Hover só dentro de `@media (hover: hover) and (pointer: fine)`.

## 6. Scroll
- Nunca ler `scrollY`/evento de scroll para animar à mão. Use, nesta ordem: `animation-timeline` CSS (com `@supports` e fallback) → IntersectionObserver para disparar → GSAP ScrollTrigger quando precisar de pin/scrub coreografado.
- ScrollTrigger: no timeline/tween de topo, nunca em filhos; não combinar `scrub` com `toggleActions`; muitos elementos → `ScrollTrigger.batch()`; `refresh()` só após mudança de layout.
- Nada de sequestrar o scroll (Lenis/smooth-scroll) em convite e mobile: pesa e enjoa. Se usar, desligar com reduced-motion e em touch.

## 7. Reduced motion (obrigatório)
- `prefers-reduced-motion: reduce` → **troca movimento por fade curto ou estado final**, nunca some com o retorno visual. GSAP: `gsap.matchMedia()`; Motion: `useReducedMotion`; CSS: `@media`.
- Loops e animações fora da tela param (IntersectionObserver).

## 8. Peso
- Orçamento: JS de animação ≤ 30 KB gzip; página inteira idealmente < 1 MB na primeira carga.
- Imagens em AVIF/WebP no tamanho exibido, com `width`/`height`; vídeo com `poster`, `muted`, `playsinline`; fontes com `font-display: swap` e só os pesos usados.
- Áudio (música do convite): só depois de um toque do usuário, nunca autoplay com som.
- React: `useGSAP()` com `scope` (ou `gsap.context()` + `revert()`); limpar timelines e ScrollTriggers ao desmontar.

## 9. Verificar (delegar ao agente `verifier`)
- Rodar `scripts/fps-probe.js` na página (cole no console ou via `javascript_tool`) durante cada cena: ele mede quadros e reporta FPS médio, p95 do tempo de quadro e quadros perdidos. Meta: p95 ≤ 20ms e < 5% de quadros perdidos com CPU 4× mais lenta.
- DevTools Performance: durante a animação não pode haver barras roxas (Layout) nem verdes grandes (Paint).
- Lighthouse mobile: LCP < 2,5s, INP < 200ms, CLS < 0,1.
- Testar com reduced-motion ligado (DevTools → Rendering) e em 375px.
- O painel do navegador embutido, quando oculto ou em emulação mobile, roda throttled (~60–70ms por quadro até parado): use-o para comparar antes/depois e achar long frames, não como número final de celular. Número final: celular real (Chrome remoto via `chrome://inspect`) ou Lighthouse mobile.

## Auditar animação que trava (`/motion auditar <caminho>`)
Diagnostique antes de mexer: rode o probe, ache a causa (propriedade de layout animada, leitura/escrita de layout no mesmo quadro, loop de `requestAnimationFrame` sem parada, blur grande, imagem pesada, estado React por quadro) e mostre a lista com `arquivo:linha` e a correção, em ordem de impacto. Só então corrija.

$ARGUMENTS
