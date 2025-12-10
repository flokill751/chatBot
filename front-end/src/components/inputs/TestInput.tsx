import { PlaceholdersAndVanishInput } from "../../components/ui/animated/placeholders-and-vanish-input"
import type React from "react"
import { useState } from "react"
import { enviarMensagem } from "../../services/api"

interface Mensagem {
  id: string
  autor: string
  texto: string
  timestamp?: string
  estilo?: string
}

interface Conversa {
  titulo: string
  mensagens: Mensagem[]
  dataCriacao: string
  ultimoAcesso?: string
}

interface TsteinputProps {
  conversaAtual: number
  todasConversas: Conversa[]
  setTodasConversas: React.Dispatch<React.SetStateAction<Conversa[]>>
  setcarregando: React.Dispatch<React.SetStateAction<boolean>>
}

export function Tsteinput({
  conversaAtual,
  setTodasConversas,
  setcarregando,
  todasConversas,
}: TsteinputProps) {
  const [mensagem, setMensagem] = useState("")
  const conversa = todasConversas[conversaAtual]
  if (!conversa) return null

  const placeholders = [
    "Compartilhe sua dúvida e vamos encontrar a melhor solução juntos.",
    "Se algo estiver confuso, estou aqui para esclarecer com tranquilidade.",
    "Envie sua pergunta e eu ajudarei você a entender cada parte.",
    "Sempre que precisar de orientação, pode contar comigo.",
    "Diga o que está procurando e eu te guio da forma mais clara possível."

  ]

  const gerarId = () =>
    `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  // Função para extrair a primeira frase digitada
  const extrairTitulo = (texto: string) => {
    return texto.split(/[.!?]/)[0].slice(0, 80)
  }

  const handleEnviar = async (mensagem: { texto: string; arquivos?: File[] }) => {
    const textoMensagem = mensagem.texto;
    if (!textoMensagem.trim()) return;

    setcarregando(true);

    const novaMensagem: Mensagem = {
      id: gerarId(),
      autor: "Você",
      texto: textoMensagem,
      timestamp: new Date().toISOString(),
    };

    // Adiciona a mensagem do usuário sem perder mensagens anteriores e define título se for a primeira
    setTodasConversas((prev) => {
      const novas = [...prev];
      const chatExistente = novas[conversaAtual];
      if (!chatExistente) return prev;

      const primeiraMensagemUsuario =
        !chatExistente.mensagens.some((msg) => msg.autor === "Você");

      if (primeiraMensagemUsuario) {
        novas[conversaAtual] = {
          ...chatExistente,
          titulo: extrairTitulo(textoMensagem),
          mensagens: [...chatExistente.mensagens, novaMensagem],
          ultimoAcesso: new Date().toISOString(),
        };
      } else {
        novas[conversaAtual] = {
          ...chatExistente,
          mensagens: [...chatExistente.mensagens, novaMensagem],
          ultimoAcesso: new Date().toISOString(),
        };
      }
      return novas;
    });

    setMensagem("");

    try {
      const resposta = await enviarMensagem(textoMensagem);
      const respostaAI: Mensagem = {
        id: gerarId(),
        autor: "Kimera",
        texto: resposta.resposta,
        timestamp: new Date().toISOString(),
        estilo: "text-indigo-600 font-bold italic",
      };

      setTodasConversas((prev) => {
        const novas = [...prev];
        novas[conversaAtual] = {
          ...novas[conversaAtual],
          mensagens: [...novas[conversaAtual].mensagens, respostaAI],
          ultimoAcesso: new Date().toISOString(),
        };
        return novas;
      });
    } catch (err) {
      console.error(err);
    } finally {
      setcarregando(false);
    }
  };




  return (<div className="flex flex-col flex-1 rounded-full border-white/20 overflow-hidden">
    <PlaceholdersAndVanishInput
      placeholders={placeholders}
      value={mensagem}
      onChange={(e) => setMensagem(e.target.value)}
      onSend={handleEnviar}
    />
  </div>
  )
}
