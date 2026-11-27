---
name: deslop
description: Auditar e melhorar uma tela com cara de IA, respeitando o sistema de design do projeto
argument-hint: "[tela ou componente]"
---
Faça o de-slop de: $ARGUMENTS

Porta de entrada para trabalho de UI. Skills por baixo, conforme o caso:
- **impeccable**: crítica, auditoria, polimento e criação de `DESIGN.md`/tokens (web e app).
- **emil-design-eng**: animação, transições e detalhes de interação.
- **web-interface-guidelines**: checklist de acessibilidade e interação (web).
- **apple-hig** (SwiftUI/AppKit) ou **android-compose-design** (Compose) quando a tela for nativa.
- **hallmark** só para landing page ou site novo, não para tela existente.

Referência: `references/design-method.md` (nesta pasta da skill): método e checklists, obrigatórios. Use os valores de lá só como ponto de partida quando o projeto não tem sistema de design.

## 1. Descobrir o sistema de design do projeto (antes de tudo)
- Procure: `design.md` ou docs de design no repo, tokens (CSS vars, `tailwind.config`, tema shadcn em `components.json`/`globals.css`, Swift `Theme`, Compose `MaterialTheme`), links de Figma na nota do vault.
- **Existe sistema:** ele manda. Use os tokens dele; se faltar um token, proponha adicionar ao sistema em vez de criar valor solto.
- **Não existe:** proponha um `DESIGN.md` pequeno com o impeccable (espaçamento, cor, tipo, raio) e peça aprovação antes de aplicar. A referência serve de ponto de partida.
- **Patterns e decisões de uso:** se o `DESIGN.md` tem essas seções, a tela precisa seguir o pattern correspondente (ex.: a listagem usa o pattern de listagem com filtro) e as decisões (ex.: modal ou página). Se não tem, anote as escolhas que a tela faz e proponha incluí-las no `DESIGN.md` ao final, em vez de decidir de novo a cada tela.

## 1b. Listar os estados (antes de desenhar ou corrigir)
- Para cada tela: padrão, vazio, carregando, erro, parcial (dados incompletos), sem permissão, e os extremos de conteúdo (texto longo, lista com 1 e com 500 itens).
- Mais de uma tela no pedido → mostre o escopo e os estados e espere o ok antes de seguir.

## 2. Auditar (sem editar ainda)
- Tire screenshot da tela (navegador embutido; desktop e mobile 375px quando for web).
- Meça os espaçamentos e raios reais (referência, seção A3) e rode a checklist da plataforma (referência: A2 mobile / A4 desktop-web).
- Confira contra o `DESIGN.md`: só tokens semânticos (nenhum HEX ou valor solto), tipografia da escala, pattern e decisões de uso seguidos.
- Mostre ao usuário: itens que falham, com o valor medido e a correção proposta, em ordem de impacto. Espere o ok.

## 3. Corrigir
- Ordem da referência: remover ruído primeiro (emoji como ícone, glow, gradiente, sombra padrão, badges, banners) → espaçamento → cor → símbolos → tipo → estrutura.
- Mude tokens e estrutura, não estilos avulsos por componente.
- Mantenha os estados de loading, vazio e erro, foco visível e contraste.
- **Repo de equipe ou com design travado:** mexa só na tela pedida; não refatore tokens globais nem componentes compartilhados sem combinar (anote a sugestão).

## 4. Verificar
- Screenshot de novo (mesmos tamanhos) e rode a checklist outra vez. Relate o que ainda falha.
- Rode lint e typecheck do projeto.
