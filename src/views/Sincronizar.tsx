import { useState } from "react";
import { Cartao } from "../components/ui";
import {
  cartoesSabidos,
  criarCodigo,
  desligarSync,
  exportarCodigo,
  importarCodigo,
  sincronizar,
  usarCodigo,
  useProgresso,
  useSync,
  type EstadoSync,
} from "../lib/progresso";

const textoEstado: Record<EstadoSync, string> = {
  desligado: "Desligada",
  "a-sincronizar": "A sincronizar…",
  sincronizado: "Sincronizado",
  offline: "Sem ligação à Internet: sincroniza quando voltar",
  indisponivel: "A sincronização na nuvem ainda não está ativa no servidor",
  erro: "Não foi possível sincronizar. Tenta outra vez",
};

async function copiar(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

export default function Sincronizar({ ir }: { ir: (r: string) => void }) {
  const progresso = useProgresso();
  const sync = useSync();
  const [codigoInserido, setCodigoInserido] = useState("");
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [transferencia, setTransferencia] = useState("");
  const [mostrarExportar, setMostrarExportar] = useState(false);

  const nCartoes = cartoesSabidos(progresso).length;
  const nConjuntos = Object.keys(progresso.exercicios).length;

  const ligar = async () => {
    const ok = await usarCodigo(codigoInserido);
    setMensagem(ok ? "Código aceite. O progresso dos dois dispositivos foi juntado." : "Código inválido. Tem 12 letras e números, no formato abcd-efgh-jk23.");
    if (ok) setCodigoInserido("");
  };

  return (
    <div className="vista">
      <button className="voltar" onClick={() => ir("")}>‹ Progresso</button>
      <h1>Sincronizar entre dispositivos</h1>
      <p className="subtexto">
        Neste dispositivo: {nCartoes} flashcards sabidos e {nConjuntos} conjuntos de exercícios feitos. Ao juntar dois dispositivos nada se perde: fica o melhor resultado de cada exercício e a marcação mais recente de cada cartão.
      </p>

      <Cartao className="destaque">
        <h2>Sincronização automática</h2>
        {sync.codigo ? (
          <>
            <p>Este dispositivo está ligado ao código:</p>
            <p className="codigo-sync">{sync.codigo}</p>
            <p className={`estado-sync estado-${sync.estado}`}>
              {textoEstado[sync.estado]}
              {sync.estado === "sincronizado" && sync.ultima ? ` às ${new Date(sync.ultima).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })}` : ""}
            </p>
            <p className="nota">No outro dispositivo, abre esta página e escreve o mesmo código em “Já tenho um código”. Guarda o código: quem o tiver vê e altera este progresso de estudo.</p>
            <div className="acoes">
              <button className="botao" onClick={() => void copiar(sync.codigo!).then((ok) => setMensagem(ok ? "Código copiado." : "Não foi possível copiar. Escreve-o à mão."))}>Copiar código</button>
              <button className="botao secundario" onClick={() => void sincronizar()}>Sincronizar agora</button>
              <button className="botao secundario" onClick={desligarSync}>Desligar</button>
            </div>
          </>
        ) : (
          <>
            <p>Cria um código neste dispositivo e usa-o nos outros. O progresso passa a ser guardado na nuvem e atualiza-se sozinho.</p>
            <button className="botao largo" onClick={() => void criarCodigo()}>Criar código de sincronização</button>
            <div className="separador"><span>ou</span></div>
            <label className="campo">
              <span>Já tenho um código</span>
              <input
                value={codigoInserido}
                onChange={(e) => setCodigoInserido(e.target.value)}
                placeholder="abcd-efgh-jk23"
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <button className="botao largo" onClick={() => void ligar()} disabled={!codigoInserido.trim()}>Ligar este dispositivo</button>
          </>
        )}
        {mensagem && <p className="mensagem" aria-live="polite">{mensagem}</p>}
      </Cartao>

      <Cartao>
        <h2>Transferência manual</h2>
        <p className="subtexto">Funciona sempre, mesmo sem a sincronização na nuvem: copia um código num dispositivo e cola-o no outro.</p>
        {mostrarExportar ? (
          <>
            <textarea className="area-codigo" readOnly value={exportarCodigo()} onFocus={(e) => e.currentTarget.select()} rows={4} />
            <div className="acoes">
              <button className="botao" onClick={() => void copiar(exportarCodigo()).then((ok) => setMensagem(ok ? "Código de transferência copiado. Cola-o no outro dispositivo." : "Seleciona o texto e copia-o à mão."))}>Copiar</button>
              <button className="botao secundario" onClick={() => setMostrarExportar(false)}>Fechar</button>
            </div>
          </>
        ) : (
          <button className="botao secundario largo" onClick={() => setMostrarExportar(true)}>Exportar o progresso deste dispositivo</button>
        )}
        <label className="campo">
          <span>Importar de outro dispositivo</span>
          <textarea className="area-codigo" value={transferencia} onChange={(e) => setTransferencia(e.target.value)} placeholder="REDES1:…" rows={3} spellCheck={false} />
        </label>
        <button
          className="botao largo"
          disabled={!transferencia.trim()}
          onClick={() => {
            const ok = importarCodigo(transferencia);
            setMensagem(ok ? "Progresso importado e juntado com o deste dispositivo." : "Código de transferência inválido. Deve começar por REDES1:");
            if (ok) setTransferencia("");
          }}
        >
          Importar
        </button>
      </Cartao>
    </div>
  );
}
