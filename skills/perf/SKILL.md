---
name: perf
description: Otimização de performance guiada por medição e data-oriented design
argument-hint: "[o que está lento / alvo]"
---
Otimize a performance de: $ARGUMENTS

Regra de ouro: **sem número de antes, não há otimização.** Só mexa no caminho quente medido.

## 1. Medir antes
- Reproduza o caso lento e meça com a ferramenta da stack (profiler, benchmark, `console.time`/`performance.now`, Instruments, Android Profiler, `EXPLAIN ANALYZE`). Rode mais de uma vez.
- Identifique onde está o tempo ou a memória. Se o gargalo for rede, banco ou renderização, as heurísticas da etapa 2 não se aplicam: trate a causa real (query, N+1, payload, re-render).
- Mostre ao usuário o gargalo e o número de partida antes de mudar código.

## 2. Redesenhar o caminho quente (data-oriented design)
Pergunte-se, em ordem:
- **Layout:** os dados estão organizados para o jeito como são lidos? Seria melhor *structure of arrays* em vez de *array of structures*? Valores só com campos primitivos → separar em vários arrays que compartilham o mesmo índice.
- **Indireção:** dá para trocar hash table por array plano? Ponteiros/referências por índice no array? Dá para guardar os dados mais usados nos bits altos do índice?
- **Mapas pequenos:** poucas entradas → open addressing (ou busca linear num array) em vez de hash map genérico.
- **Alocação:** listas no heap que costumam ser pequenas → lista na stack com capacidade inline. Evitar alocar dentro do loop quente.
- **Flags:** array de bool → bitset.
- **Cache de computação é sintoma de design lento:** não adicione cache em memória para esconder trabalho repetido; redesenhe para não repetir o trabalho. Avalie remover caches de computação existentes que só existem por isso.
  - Exceção: cache HTTP/CDN, cache de framework (Next, React Query), cache de query de banco e memoização de I/O **não** são "cope"; não remova sem medir e sem pedido.

Adapte à linguagem: em JS/TS use typed arrays (`Float64Array`, `Uint32Array`) para SoA e bitsets; em Kotlin/Swift prefira arrays de primitivos e structs de valor.

## 2b. Checklist web (apps web: Next.js, React, APIs)
Conferir primeiro; são baratos e quase sempre corretos:
- Loading com skeleton; UI otimista quando a ação quase sempre dá certo.
- Imagens WebP/AVIF com tamanho certo e lazy load abaixo da dobra; fontes self-hosted com poucos pesos.
- Scripts de terceiros carregados depois da página.
- Sem chamadas duplicadas à API; requisições independentes em paralelo; debounce em busca/autocomplete; paginação.
- Timeout em toda chamada externa; respostas de IA em streaming.
- Banco: sem N+1, só as colunas necessárias, índice nas queries frequentes, conexões reutilizadas (pool).
- Remover dependências não usadas; testar em celular e rede lenta.

Já vem da plataforma (não reimplementar): CDN, Brotli/GZIP e cache de estáticos na Vercel; code splitting por rota e SSR/SSG no Next.js.

**Só com medição mostrando o gargalo** (custam infraestrutura e manutenção): Redis/cache de dados, fila em segundo plano, várias instâncias, OpenTelemetry, virtualização de lista, memoização contra re-render.

## 3. Medir depois
- Rode a mesma medição da etapa 1. Mostre antes × depois.
- Ganho pequeno ou nenhum → reverta a mudança e diga. Complexidade sem ganho medido não fica.
- Rode testes, lint e typecheck do projeto.

## 4. Registrar
Registre nas notas do projeto (`docs/`, ou o vault de notas se o ambiente tiver um): o gargalo, a mudança, os números antes × depois e o que foi descartado.
