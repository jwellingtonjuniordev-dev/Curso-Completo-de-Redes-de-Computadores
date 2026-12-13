import { useMemo, useState } from "react";
import { Barra } from "../components/ui";
import { flashcards } from "../data/flashcards";
import { CHAVE_CARTOES, useGuardado } from "../hooks";

function baralhar<T>(lista: T[]): T[] {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const modulosComCartoes = [...new Set(flashcards.map((f) => f.modulo))];

export default function Cartoes({ moduloInicial }: { moduloInicial?: number }) {
  const [sabidos, setSabidos] = useGuardado<string[]>(CHAVE_CARTOES, []);
  const [modulo, setModulo] = useState<number | "todos">(moduloInicial ?? "todos");
  const [soPorSaber, setSoPorSaber] = useState(false);
  const [semente, setSemente] = useState(0);
  const [indice, setIndice] = useState(0);
  const [virado, setVirado] = useState(false);

  const baralho = useMemo(() => {
    const base = flashcards.filter(
      (f) => (modulo === "todos" || f.modulo === modulo) && (!soPorSaber || !sabidos.includes(f.id)),
    );
    return semente === 0 ? base : baralhar(base);
    // o baralho só é recalculado quando muda o filtro ou se baralha
  }, [modulo, soPorSaber, semente]);

  const filtroTotal = flashcards.filter((f) => modulo === "todos" || f.modulo === modulo);
  const sabidosFiltro = filtroTotal.filter((f) => sabidos.includes(f.id)).length;
  const cartao = baralho[indice];

  const reiniciar = () => { setIndice(0); setVirado(false); };
  const avancar = () => { setVirado(false); setIndice((i) => i + 1); };
  const marcar = (sei: boolean) => {
    if (!cartao) return;
    setSabidos((s) => (sei ? [...new Set([...s, cartao.id])] : s.filter((id) => id !== cartao.id)));
    avancar();
  };

  return (
    <div className="vista">
      <h1>Flashcards</h1>
      <p className="subtexto">Toca no cartão para o virar. Marca o que já sabes e repete o resto. Os cartões que responderiam diretamente às avaliações pendentes (3.2 e 3.5) só entram depois da correção.</p>

      <div className="chips-rolar">
        <button className={modulo === "todos" ? "ativo" : ""} onClick={() => { setModulo("todos"); reiniciar(); }}>Todos</button>
        {modulosComCartoes.map((m) => (
          <button key={m} className={modulo === m ? "ativo" : ""} onClick={() => { setModulo(m); reiniciar(); }}>Módulo {m}</button>
        ))}
      </div>

      <div className="estado-cartoes">
        <span>{sabidosFiltro} de {filtroTotal.length} sabidos</span>
        <label className="interruptor">
          <input type="checkbox" checked={soPorSaber} onChange={(e) => { setSoPorSaber(e.target.checked); reiniciar(); }} />
          Só os que faltam
        </label>
      </div>
      <Barra valor={filtroTotal.length ? Math.round((sabidosFiltro / filtroTotal.length) * 100) : 0} />

      {cartao ? (
        <>
          <p className="contador">Cartão {indice + 1} de {baralho.length} · {cartao.tema}</p>
          <button className={`flashcard ${virado ? "virado" : ""}`} onClick={() => setVirado((v) => !v)} aria-label={virado ? "Mostrar pergunta" : "Mostrar resposta"}>
            <span className="flashcard-interior">
              <span className="flashcard-face frente">
                <small>Pergunta</small>
                {cartao.frente}
              </span>
              <span className="flashcard-face verso">
                <small>Resposta</small>
                {cartao.verso}
              </span>
            </span>
          </button>
          <div className="acoes centrado">
            <button className="botao secundario" onClick={() => marcar(false)}>Rever outra vez</button>
            <button className="botao" onClick={() => marcar(true)}>Já sei</button>
          </div>
        </>
      ) : (
        <div className="cartao fim-baralho">
          <p><strong>Baralho terminado.</strong> {soPorSaber && sabidosFiltro === filtroTotal.length ? "Sabes todos os cartões deste filtro!" : "Volta a passar pelos cartões ou baralha-os."}</p>
        </div>
      )}

      <div className="acoes centrado">
        <button className="botao secundario" onClick={() => { setSemente((s) => s + 1); reiniciar(); }}>Baralhar</button>
        <button className="botao secundario" onClick={reiniciar}>Recomeçar</button>
      </div>
    </div>
  );
}
