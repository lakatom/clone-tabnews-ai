import { Suspense } from "react";
import Confetti from "./confetti";

// A página é gerada estaticamente e regenerada em segundo plano (ISR)
// no máximo a cada 60 segundos, em vez de ser renderizada a cada requisição.
export const revalidate = 60;

const URL_API_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

const TEMPO_LIMITE_API_MS = 5000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_API_CONTEUDOS, {
      next: { revalidate },
      signal: AbortSignal.timeout(TEMPO_LIMITE_API_MS),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  return totalDeConteudos !== null ? (
    <>
      O TabNews já tem{" "}
      <strong>{totalDeConteudos.toLocaleString("pt-BR")}</strong> conteúdos
      publicados.
    </>
  ) : (
    "Não foi possível carregar o total de conteúdos publicados no TabNews."
  );
}

const estiloMain = {
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "1.5rem",
  padding: "2rem 1rem",
  textAlign: "center",
  fontFamily: "system-ui, sans-serif",
};

const estiloDescricao = {
  maxWidth: "40rem",
  fontSize: "1.25rem",
  lineHeight: 1.5,
};

export default function Home() {
  return (
    <main style={estiloMain}>
      <Confetti />

      <h1>🚧 Em Construção 🚧</h1>

      <p style={estiloDescricao}>
        Estamos neste exato momento recontruindo o TabNews, isso tudo para
        aprendermos a usar os LLMs e harness para construir algo de valor que
        vai impactar a vida de muitas pessoas.
      </p>

      <p>
        <Suspense fallback="Carregando o total de conteúdos publicados…">
          <TotalDeConteudos />
        </Suspense>
      </p>

      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
