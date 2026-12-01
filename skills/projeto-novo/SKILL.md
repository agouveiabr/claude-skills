---
name: projeto-novo
description: "Começa um projeto do zero, da ideia ao plano de construção: conceito, escopo e regras de negócio, stack, marca e design system, telas no Penpot, scaffold e plano. Use quando o usuário quiser iniciar, idealizar ou planejar um projeto novo numa pasta vazia ou quase vazia."
argument-hint: "[ideia | escopo | stack | design | telas | scaffold | plano]"
---
Comece (ou retome) um projeto do zero na pasta atual.

## Antes de qualquer fase
- A pasta atual é a do projeto. Sem git: `git init` e `git switch -c docs/kickoff` (nunca trabalhar na `main`).
- **O estado vive nos arquivos, não na conversa.** Leia o que já existe em `docs/` e `DESIGN.md` e mostre: "fases prontas: …; próxima: …". Com argumento (`/projeto-novo design`), vá direto para essa fase (refazer = mostrar o arquivo atual e propor mudanças, nunca sobrescrever sem ok).
- Uma fase por vez. Cada fase termina num arquivo e numa **parada para o ok do usuário**.
- Perguntas uma de cada vez, sempre com a sua recomendação e o porquê (estilo grill-me). Se a resposta está no que já foi escrito, leia em vez de perguntar.

## Fases
1. **Ideia** → `docs/ideia.md`
   Problema, para quem, como resolvem hoje, proposta, o que o projeto **não** é, e 1–2 métricas de sucesso do MVP. Pergunte também qual o MVP mais simples que testa se alguém quer isso (às vezes um formulário e trabalho manual bastam), para separar o MVP do produto inteiro. Escreva com as palavras do usuário. Esforço recomendado: `/effort high`.
2. **Escopo e regras** → `docs/escopo.md` e `docs/regras-de-negocio.md`
   Personas, fluxos principais (passo a passo), o que entra no MVP e o que fica para depois. Regras numeradas e verificáveis ("R1: …"). Este arquivo é a fonte da verdade das regras.
3. **Stack e arquitetura** → `docs/decisoes/0001-stack.md`
   Proponha no máximo 2 opções a partir das fases 1–2 e do que o usuário já domina; recomende uma. Prefira o simples e conhecido a construir infraestrutura própria (evite overengineering). Se houver dúvida técnica real ("essa biblioteca/serviço faz isso?"), proponha uma PoC pequena e descartável antes de decidir. Inclua: estrutura de pastas, banco, auth, onde hospedar e custo mensal, dados pessoais/LGPD (se houver: dados de mentira em dev) e o `risco:` (`alto`/`medio`/`baixo`). Consulte docs atuais (Context7) para versões. Esforço recomendado: `/effort high`.
4. **Marca e design system** → `docs/marca/` e `DESIGN.md`
   - Marca (opcional; pule se o usuário disser "sem marca agora"): 3–5 opções de nome com o porquê (checagem de domínio só se pedirem); 2–3 rascunhos de logo em SVG com a skill `vectorcraft-illustration`; 3 adjetivos de tom, paleta e tipografia.
   - Design system com a skill `impeccable` (ou `craft-setup`). O `DESIGN.md` tem estas seções, todas obrigatórias:
     1. **Tokens** em dois níveis: primitivos (`blue-600`) e semânticos (`color-action-primary`, `color-feedback-error`); componentes usam só os semânticos. Light e dark, cores de feedback.
     2. **Tipografia:** escala de tamanhos, pesos e altura de linha, com o uso de cada nível.
     3. **Estilos:** escala de espaçamento (4 ou 8px), raios, bordas e sombras.
     4. **Componentes base:** consomem os tokens, sem estilo próprio, com os estados (hover, foco, desabilitado, carregando, erro) e contraste mínimo.
     5. **Patterns:** soluções que se repetem no produto (ex.: listagem com filtro, formulário com validação, confirmação de ação destrutiva, login), com a estrutura de cada uma.
     6. **Decisões de uso:** regras para o que o agente não deduz do código (ex.: modal só para ação curta sem navegação; uma ação primária por tela; radio até 5 opções, depois select; quando usar toast ou mensagem inline).
     Patterns e decisões começam pequenos (3–5 de cada) e crescem: cada escolha nova de UI feita numa tela vira item aqui.
5. **Telas no Penpot**
   - Ferramenta principal: Penpot (nuvem, design.penpot.app) pelo MCP `penpot`. Pré-requisito: o arquivo aberto no navegador com o MCP conectado (aba ativa). Sem as ferramentas `penpot` ou com "No userToken found", pare e peça ao usuário para conectar; não peça, leia nem grave o token.
   - Use `high_level_overview` e `penpot_api_info` antes de desenhar; crie com `execute_code` (API de plugins), em poucas chamadas grandes.
   - Comece pelos tokens do `DESIGN.md` (cores, espaçamentos, tipografia) e componentes base; as telas usam os tokens e os componentes, não valores soltos. Defina a fonte do `DESIGN.md` (o padrão do Penpot é Work Sans).
   - Passada 1: wireframe de todas as telas do MVP (cinza, layout e fluxo). Ok do usuário.
   - Passada 2: alta fidelidade com os tokens, só nas telas aprovadas.
   - Para cada tela, os estados: padrão, vazio, carregando, erro, parcial, sem permissão. Liste em `docs/telas.md` (tela → fluxo → estados → nome do board no Penpot).
   - Para conferir, exporte cada board com `export_shape` (a imagem volta para o agente; salve em `docs/telas/` se precisar do arquivo).
   - Sem Penpot (navegador fechado, offline, muitas telas em lote): FigCraft CLI (`figcraft-cli run` com script JSON → `render` PNG e `convert` para `.penpot`, que o usuário importa no Penpot). Plano B só se o usuário pedir: HTML estático em `docs/telas/`.
6. **Scaffold e Milestone 0 (no ar desde o primeiro dia)**
   Delegue ao agente `implementer` a criação do projeto na stack de `docs/decisoes/0001-stack.md` (estrutura, lint, typecheck, formatter, `.env.example` sem segredos). Instalar dependências pede aprovação. Depois rode `/projeto-init` (entra no modo leve ou completo sozinho).
   Milestone 0: uma página "em construção" publicada no host escolhido (domínio, se houver), com deploy automático a partir do repositório. O caminho até produção fica pronto antes de qualquer funcionalidade. Deploy, domínio e DNS pedem aprovação.
7. **Plano** → `docs/plano.md` e Milestones/Issues no GitHub
   - **Milestone 1: Fundação**, antes das funcionalidades, com o que couber na stack: testes automatizados rodando (com um teste de verdade), endpoint ou página de saúde (`/status`), variáveis de ambiente (`.env.example`), migrations do banco, ambiente de homologação, CI (testes + lint) e padrão de commits.
   - Depois, uma milestone por bloco de valor do MVP (ex.: usuários e acesso; fluxo principal; telas).
   - Cada passo é uma Issue pequena (independente, valiosa, testável, cabe numa branch), com critério de pronto. Nada de tudo-ou-nada: se um passo não cabe numa sessão, quebre mais.
   - Com aprovação, crie as Milestones e Issues no GitHub com `gh` (`gh api repos/{owner}/{repo}/milestones`, `gh issue create --milestone`).
   - Para cada passo, classifique tipo (feature, correcao, ajuste, infra, doc) e tamanho (P/M/G). Se o ambiente tiver uma base de entregas (ex.: `~/DEV/mAInd/Config/entregas.py estimar --tipo <t> --tam <P|M|G>`), dê uma faixa por comparáveis, separando trabalho do agente de prazo até o merge; sem base ou com menos de 3 comparáveis, escreva "não sei" — nunca estime em dias de gente. Inclua a auditoria de segurança (`security-audit`) antes do MVP e registre `auditoria:` na nota do vault depois.

## Fim de cada fase
1. Mostre o arquivo gerado e espere o ok.
2. Proponha o commit (`docs: ideia`, `docs: escopo e regras`, `docs: stack decision`, …). Commit só com autorização explícita.
3. Se o ambiente tiver um vault de notas com script de backup (ex.: `~/DEV/mAInd/Config/wrap.sh`) e a nota do projeto já existir, rode o backup; senão, pule.
4. Pergunte se o usuário quer seguir nesta sessão ou abrir outra (avise se a sessão já estiver longa). Não é regra: ele decide.

$ARGUMENTS
