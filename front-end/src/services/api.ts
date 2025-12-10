const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export async function enviarMensagem(mensagem: string) {
  const res = await fetch(`${BACKEND_URL}/responder`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mensagem }),
  });

  if (!res.ok) {
    throw new Error("Erro na API: " + res.statusText);
  }

  return res.json() as Promise<{ resposta: string }>;
}
