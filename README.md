# Curso Completo de Redes de Computadores

Site do curso (React + TypeScript + Vite), em português europeu e pensado primeiro para telemóvel:

- **Progresso:** anel de progresso, mapa dos 16 módulos, aulas do módulo em curso e avaliações face ao objetivo de 80%.
- **Módulos:** explicação clara de cada módulo, analogia, conceitos-chave e ligações para estudar.
- **Fluxogramas dinâmicos:** 18 diagramas animados e interativos, pelo menos um por módulo (árvores de decisão, diagramas de sequência e percursos por cenários).
- **Praticar:** exercícios de treino para os 16 módulos, com dicas progressivas e explicação após cada resposta.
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
- `exercicios.ts` e `exercicios-modulos.ts`: exercícios de treino com dicas
- `fluxos.ts`: fluxogramas definidos por dados
- `flashcards.ts`: cartões de memorização

Regra: as perguntas e soluções das avaliações pendentes não são publicadas. Exercícios e flashcards usam outros valores e as dicas explicam o método, sem dar a resposta.

## Publicação

Publicado no Vercel (Framework Preset: Vite, comando `npm run build`, pasta `dist`). Cada push para `main` gera uma nova publicação.
