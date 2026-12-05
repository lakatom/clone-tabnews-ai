"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

// A biblioteca só é baixada no navegador, fora do bundle inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const estiloConfetti = { position: "fixed", inset: 0, pointerEvents: "none" };

const consultaMenosMovimento = "(prefers-reduced-motion: reduce)";

function assinarResize(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function assinarMenosMovimento(callback) {
  const media = window.matchMedia(consultaMenosMovimento);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

const lerLargura = () => window.innerWidth;
const lerAltura = () => window.innerHeight;
const lerMenosMovimento = () =>
  window.matchMedia(consultaMenosMovimento).matches;
const noServidor = () => null;

export default function Confetti() {
  const largura = useSyncExternalStore(assinarResize, lerLargura, noServidor);
  const altura = useSyncExternalStore(assinarResize, lerAltura, noServidor);
  // Respeita quem prefere menos animações (e economiza CPU/bateria).
  const menosMovimento = useSyncExternalStore(
    assinarMenosMovimento,
    lerMenosMovimento,
    noServidor,
  );
  const [ativo, setAtivo] = useState(true);

  // Desmonta o canvas quando a animação termina.
  if (!ativo || menosMovimento !== false || largura === null) return null;

  return (
    <ReactConfetti
      width={largura}
      height={altura}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setAtivo(false)}
      style={estiloConfetti}
    />
  );
}
