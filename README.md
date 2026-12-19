# Curso Completo de Redes de Computadores

Site do curso (React + TypeScript + Vite), em português europeu e pensado primeiro para telemóvel.

## Organização do site

Cinco secções na barra de navegação, e em todas as páginas um caminho ("Início › Curso › Módulo 3 › Aula 3.5") que mostra onde o aluno está:

| Secção | Rota | Para quê |
|---|---|---|
| Início | `#/` | Onde estou e o que faço a seguir: módulo atual, próxima aula, pontos a rever |
| Curso | `#/curso` · `#/curso/3` · `#/curso/3/explicacao` · `#/curso/3/praticar` · `#/curso/3/aula/3.5` | Os 16 módulos em 6 partes; cada módulo tem Aulas, Explicação (em passos) e Praticar |
| Praticar | `#/praticar` · `#/cartoes` · `#/fluxos` | Exercícios com dicas por módulo, teste aleatório, flashcards e fluxogramas |
| Avaliações | `#/avaliacoes` · `#/testes-ia` | Avaliações oficiais das aulas e testes corrigidos por IA |
| Progresso | `#/progresso` · `#/sincronizar` | Resultados, evolução, conceitos dominados e a reforçar, sincronização |

As ligações antigas `#/modulos/N` continuam a funcionar (passam para `#/curso/N`).

## Funcionalidades

- **Progresso:** anel de progresso, mapa dos 16 módulos, aulas do módulo em curso e avaliações face ao objetivo de 80%.
- **Módulos:** explicação clara de cada módulo, analogia, conceitos-chave e ligações para estudar.
- **Fluxogramas dinâmicos:** 18 diagramas animados e interativos, pelo menos um por módulo (árvores de decisão, diagramas de sequência e percursos por cenários).
- **Praticar:** exercícios de treino para os 16 módulos, com dicas progressivas e explicação após cada resposta. A ordem das perguntas e das opções é sorteada em cada sessão, e o teste aleatório sorteia 5 perguntas de um módulo ou de todos.
- **Flashcards:** cartões de memorização para os 16 módulos, com progresso guardado no dispositivo.
- **Testes com IA:** perguntas objetivas e de resposta aberta por aula (Módulos 1 e 2 e Aulas 3.1 a 3.5). As respostas escritas são corrigidas pelo Claude (se houver chave), por palavras-chave (grátis) ou pelo Ollama no PC do aluno (grátis). Os testes das aulas com avaliação oficial só abrem depois de essa avaliação ser submetida.
- **Aprender com os erros:** depois de uma avaliação oficial, a IA explica cada resposta errada de forma personalizada.
- **Revisão sugerida:** junta exercícios, avaliações e testes com IA para mostrar os temas mais fracos, com ligações para as explicações, fluxogramas, exercícios e flashcards. Opcionalmente, a IA monta um plano de revisão.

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

- `curso.ts`: módulos, partes do curso, aulas de cada módulo (`aulasPorModulo`), avaliações, dificuldades, laboratórios e próximos passos
- `explicacoes.ts`: explicação de cada módulo
- `aprofundar.ts`: exemplo prático resolvido, diagrama, pontos de atenção e resumo final de cada módulo

As aulas completas, em Markdown, estão em `aulas/`. Para mostrar uma aula no site, indicar o ficheiro em `ficheiro` na aula correspondente de `aulasPorModulo`: a página divide-a pelos títulos `##` e cria o índice "Nesta aula".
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

## Correção com IA

A função `api/ia.ts` chama o Claude (modelo `claude-opus-5-5`) a partir do servidor; a chave nunca chega ao navegador.

Para a ligar: no Vercel, **Settings → Environment Variables**, criar `ANTHROPIC_API_KEY` com uma chave da [Claude Console](https://platform.claude.com/) e fazer **Redeploy**. Também precisa do Upstash Redis (já ligado), que guarda os limites de uso.

- **Sem a chave (custo zero)**, o site corrige tudo na mesma: as objetivas pela base de respostas e as abertas por palavras-chave (`CHAVES` em `api/ia.ts`, aproximado), mostrando o que falta. Há ainda duas opções grátis para uma correção completa:
  - **Chat do curso:** um botão copia as respostas, os critérios e o pedido de correção para colar no chat do curso.
  - **Ollama:** quem tiver o Ollama no PC corrige as abertas com um modelo local (ex.: `ollama pull gemma4:e4b`). O navegador fala diretamente com `http://localhost:11434`; é preciso definir `OLLAMA_ORIGINS` com o endereço do site antes de abrir o Ollama.
- Limites para controlar custos: 25 pedidos por dia por código de sincronização e 300 por dia no total (em `api/ia.ts`).
- As explicações das avaliações oficiais ficam guardadas no Redis: pedir outra vez não volta a gastar.
- Enunciados em `src/data/testes-ia.ts`; soluções (opção certa, resposta-modelo e critérios) em `api/ia.ts`. Os ids têm de coincidir.

## Ollama: instalação e teste (Windows)

1. Instalar: `winget install Ollama.Ollama` (ou o instalador de https://ollama.com/download). Fica a correr junto ao relógio.
2. Modelo recomendado: `ollama pull gemma4:e4b`. Nos testes reais (19/12/2026) acertou 12/12 com ~15 s por resposta sem "pensar"; o `qwen3:8b` acertou 90% mas demorou ~95 s por resposta. O site envia `think: false` (sem raciocínio) para ser rápido.
3. Permitir o site: fechar o Ollama (ícone junto ao relógio → Quit), correr `setx OLLAMA_ORIGINS "https://curso-completo-de-redes-de-computad.vercel.app"` e abrir o Ollama outra vez.
4. Testar: na pasta do repositório, `powershell -ExecutionPolicy Bypass -File scripts\testar-ollama.ps1` (ou `-Modelos gemma4:e4b,qwen3:8b` para comparar). O agente de teste verifica a instalação e a permissão, corrige 50 respostas com resultado conhecido (`scripts/ollama-casos.json`) e grava `relatorio-ollama.md` com o acerto e o tempo de cada modelo.

## Publicação

Publicado no Vercel (Framework Preset: Vite, comando `npm run build`, pasta `dist`). Cada push para `main` gera uma nova publicação.
