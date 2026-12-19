# Curso Completo de Redes de Computadores

Site do curso (React + TypeScript + Vite), em português europeu e pensado primeiro para telemóvel:

- **Progresso:** anel de progresso, mapa dos 16 módulos, aulas do módulo em curso e avaliações face ao objetivo de 80%.
- **Módulos:** explicação clara de cada módulo, analogia, conceitos-chave e ligações para estudar.
- **Fluxogramas dinâmicos:** 18 diagramas animados e interativos, pelo menos um por módulo (árvores de decisão, diagramas de sequência e percursos por cenários).
- **Praticar:** exercícios de treino para os 16 módulos, com dicas progressivas e explicação após cada resposta. A ordem das perguntas e das opções é sorteada em cada sessão, e o teste aleatório sorteia 5 perguntas de um módulo ou de todos.
- **Flashcards:** cartões de memorização para os 16 módulos, com progresso guardado no dispositivo.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # gera a pasta dist/
```

## Atualizar o conteúdo

Os dados estão em `src/data/`:

- `curso.ts`: módulos, aulas, avaliações, laboratórios e próximos passos
- `explicacoes.ts`: explicação de cada módulo
- `aprofundar.ts`: exemplo prático resolvido, diagrama, pontos de atenção e resumo final de cada módulo

As aulas completas, em Markdown, estão em `aulas/`.
- `exercicios.ts` e `exercicios-modulos.ts`: exercícios de treino com dicas
- `fluxos.ts`: fluxogramas definidos por dados
- `flashcards.ts`: cartões de memorização

Regra: as perguntas e soluções das avaliações pendentes não são publicadas. Exercícios e flashcards usam outros valores e as dicas explicam o método, sem dar a resposta.

## Sincronização entre dispositivos

O progresso de estudo (flashcards e exercícios) fica no dispositivo e pode ser sincronizado:

- **Automática:** no separador Progresso → Sincronizar, cria-se um código (ex.: `abcd-efgh-jk23`) e usa-se o mesmo código nos outros dispositivos. A função `api/progresso.ts` guarda o progresso no Upstash Redis.
- **Manual:** exportar um código `REDES1:…` num dispositivo e importá-lo no outro. Funciona sem servidor.

Ao juntar dispositivos nada se perde: fica o melhor resultado de cada exercício e a marcação mais recente de cada cartão.

Estado: ativa (Upstash Redis ligado ao projeto a 14/12/2026).

Para a ativar noutro projeto: no Vercel, **Storage → Create → Upstash (Redis)** e ligar ao projeto. As variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN` (ou `UPSTASH_REDIS_REST_URL` e `UPSTASH_REDIS_REST_TOKEN`) são criadas automaticamente. Depois é preciso uma nova publicação (Redeploy).

## Publicação

Publicado no Vercel (Framework Preset: Vite, comando `npm run build`, pasta `dist`). Cada push para `main` gera uma nova publicação.
