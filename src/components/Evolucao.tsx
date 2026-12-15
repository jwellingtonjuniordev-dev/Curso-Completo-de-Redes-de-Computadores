import { Barra, Cartao } from "./ui";
import { modulos } from "../data/curso";
import type { Progresso } from "../lib/fundir";

const dataCurta = (t: number) => new Date(t).toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit" });

export default function Evolucao({ progresso, ir }: { progresso: Progresso; ir: (r: string) => void }) {
  const tentativas = Object.entries(progresso.tentativas)
    .map(([id, t]) => {
      const respostas = Object.values(t.r);
      const certas = respostas.filter((x) => x.c).length;
      return { id, ...t, respondidas: respostas.length, certas, pct: respostas.length ? Math.round((certas / respostas.length) * 100) : 0 };
    })
    .filter((t) => t.respondidas > 0)
    .sort((a, b) => a.t - b.t);

  if (!tentativas.length) {
    return (
      <section>
        <h2>Evolução</h2>
        <Cartao>
          <p>Ainda não há respostas registadas. Cada resposta nos exercícios e nos testes aleatórios fica gravada logo, mesmo que saias a meio.</p>
          <button className="botao" onClick={() => ir("praticar")}>Começar a praticar</button>
        </Cartao>
      </section>
    );
  }

  // Última resposta dada a cada pergunta: mostra o domínio atual por módulo.
  const ultima = new Map<string, { c: boolean; m: number }>();
  for (const t of tentativas) for (const [q, r] of Object.entries(t.r)) ultima.set(q, r);
  const porModulo = new Map<number, { certas: number; total: number }>();
  for (const r of ultima.values()) {
    const x = porModulo.get(r.m) ?? { certas: 0, total: 0 };
    x.total++;
    if (r.c) x.certas++;
    porModulo.set(r.m, x);
  }

  const totalRespostas = tentativas.reduce((s, t) => s + t.respondidas, 0);
  const totalCertas = tentativas.reduce((s, t) => s + t.certas, 0);
  const recentes = tentativas.slice(-12);
  const ultimas = [...tentativas].reverse().slice(0, 6);

  return (
    <section>
      <h2>Evolução</h2>
      <p className="subtexto">Todas as respostas dos exercícios e testes aleatórios, em todos os teus dispositivos sincronizados.</p>

      <div className="estatisticas-evolucao">
        <div><strong>{tentativas.length}</strong><span>sessões</span></div>
        <div><strong>{totalRespostas}</strong><span>respostas</span></div>
        <div><strong>{Math.round((totalCertas / totalRespostas) * 100)}%</strong><span>de acerto</span></div>
        <div><strong>{ultima.size}</strong><span>perguntas diferentes</span></div>
      </div>

      <Cartao>
        <h3>Últimas sessões</h3>
        <div className="grafico-evolucao" role="img" aria-label="Percentagem de acerto das últimas sessões">
          <div className="grafico-meta" style={{ bottom: "80%" }}><span>80%</span></div>
          {recentes.map((t) => (
            <div key={t.id} className="grafico-coluna" title={`${t.titulo}: ${t.certas}/${t.respondidas} (${t.pct}%)`}>
              <div className={`grafico-barra ${t.pct >= 80 ? "ok" : "baixo"}`} style={{ height: `${Math.max(t.pct, 3)}%` }} />
            </div>
          ))}
        </div>
        <div className="grafico-eixo">
          <span>{dataCurta(recentes[0].t)}</span>
          <span>{dataCurta(recentes[recentes.length - 1].t)}</span>
        </div>
      </Cartao>

      <Cartao>
        <h3>Domínio por módulo</h3>
        <p className="nota">Conta a última resposta que deste a cada pergunta.</p>
        <ul className="dominio">
          {modulos
            .filter((m) => porModulo.has(m.numero))
            .map((m) => {
              const x = porModulo.get(m.numero)!;
              const p = Math.round((x.certas / x.total) * 100);
              return (
                <li key={m.numero}>
                  <div className="linha-avaliacao">
                    <span>M{m.numero} · {m.titulo}</span>
                    <strong>{x.certas}/{x.total}</strong>
                  </div>
                  <Barra valor={p} meta={80} />
                </li>
              );
            })}
        </ul>
      </Cartao>

      <Cartao>
        <h3>Histórico recente</h3>
        <ul className="historico">
          {ultimas.map((t) => (
            <li key={t.id}>
              <span>
                <strong>{t.titulo}</strong>
                <small>
                  {new Date(t.t).toLocaleString("pt-PT", { dateStyle: "short", timeStyle: "short" })}
                  {t.respondidas < t.total ? ` · ${t.respondidas} de ${t.total} respondidas` : ""}
                </small>
              </span>
              <span className={`pct ${t.pct >= 80 ? "ok" : "baixo"}`}>{t.certas}/{t.respondidas}</span>
            </li>
          ))}
        </ul>
      </Cartao>
    </section>
  );
}
