import { useCallback, useEffect, useState } from "react";

export function useRota(): [string[], (rota: string) => void] {
  const ler = () => window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [partes, setPartes] = useState<string[]>(ler);

  useEffect(() => {
    const aoMudar = () => {
      setPartes(ler());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);

  const ir = useCallback((rota: string) => {
    window.location.hash = `/${rota}`;
  }, []);

  return [partes, ir];
}

export function useGuardado<T>(chave: string, inicial: T): [T, (v: T | ((a: T) => T)) => void] {
  const [valor, setValor] = useState<T>(() => {
    try {
      const bruto = localStorage.getItem(chave);
      return bruto ? (JSON.parse(bruto) as T) : inicial;
    } catch {
      return inicial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      // armazenamento indisponível (modo privado): ignorar
    }
  }, [chave, valor]);

  return [valor, setValor];
}

// Estado de estudo partilhado entre vistas
export const CHAVE_CARTOES = "redes:cartoes-sabidos";
export const CHAVE_EXERCICIOS = "redes:exercicios-melhor";

export function usePrefereMenosMovimento() {
  const [reduzir, setReduzir] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
  );
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const f = () => setReduzir(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return reduzir;
}
