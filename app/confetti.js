"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// A biblioteca só é baixada no navegador, fora do bundle inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const estiloConfetti = { position: "fixed", inset: 0, pointerEvents: "none" };

export default function Confetti() {
  const [tamanho, setTamanho] = useState(null);
  const [ativo, setAtivo] = useState(true);

  useEffect(() => {
    // Respeita quem prefere menos animações (e economiza CPU/bateria).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAtivo(false);
      return;
    }

    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, []);

  // Desmonta o canvas e o listener de resize quando a animação termina.
  if (!ativo || !tamanho) return null;

  return (
    <ReactConfetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setAtivo(false)}
      style={estiloConfetti}
    />
  );
}
