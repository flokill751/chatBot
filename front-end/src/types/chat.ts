export interface Mensagem {
  id: string
  autor: string
  texto: string
  timestamp?: string
  arquivos?: File[]
}

export interface Conversa {
  id: number
  titulo: string
  mensagens: Mensagem[]
  dataCriacao: string
  ultimoAcesso?: string
  fixado: boolean
  editadoTitulo?: boolean
  }

  
export interface FloatingDockItem {
  id: "bot" | "modo" | "anexo";
  title: string;
  icon: React.ReactNode;
  onClick: () => void;
  active?: boolean;
}
