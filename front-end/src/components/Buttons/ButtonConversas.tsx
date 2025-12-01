import type { Conversa } from "src/types/chat";
import ChatDropdown from "../inputs/ChatDropdown";
import { Icon } from "@iconify/react";
import React from "react";
import { createPortal } from "react-dom";

interface Props {
    conversas: Conversa;
    index: number;
    conversaAtual?: number;
    onSelecionarConversas?: (id: number) => void;
    onRenomear: (id: number, novoNome: string) => void;
    onExcluir: (id: number) => void;
    onFixar: (id: number) => void;
    onLimpar: (id: number) => void;
}

export default function ButtonConversas({
    conversas,
    index,
    conversaAtual,
    onSelecionarConversas,
    onRenomear,
    onExcluir,
    onFixar,
    onLimpar
}: Props) {

    const [modalAberto, setModalAberto] = React.useState(false);
    const [novoNome, setNovoNome] = React.useState(conversas.titulo);

    const salvar = () => {
        if (novoNome.trim()) {
            onRenomear(conversas.id, novoNome);
            setModalAberto(false);
        }
    };

    return (
        <>
            {/* Botão principal */}
            <button
                onClick={() => onSelecionarConversas?.(conversas.id)}
                className={`h-15 flex items-center gap-3 w-full p-4 rounded-xl text-left transition-all duration-200 group relative
                    ${conversaAtual === conversas.id
                        ? "h-14 bg-blue-500/20 border border-blue-500/30 text-white"
                        : "h-14 text-gray-300 hover:bg-gray-800/80 hover:text-white"
                    }`}
            >
                <div className={`p-2 rounded-xl ${conversaAtual === conversas.id ? "bg-blue-500" : "bg-gray-700"}`}>
                    <Icon icon="lucide:message-circle" className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                    {conversas.fixado && (
                        <span className="text-[10px] text-green-400 font-bold block mb-1">📌 Fixado</span>
                    )}
                    <span className="text-sm font-medium truncate text-white">
                        {conversas.titulo}
                    </span>
                </div>

                <div
                    className="opacity-0 group-hover:opacity-100 transition-all flex items-center"
                    onClick={(e) => e.stopPropagation()}
                >
                    <ChatDropdown
                        conversaId={conversas.id}
                        onExcluir={onExcluir}
                        onFixar={onFixar}
                        onLimpar={onLimpar}
                        fixado={conversas.fixado}
                        onRenomear={() => setModalAberto(true)} // abre modal
                    >
                        <div className="p-2 rounded-xl hover:bg-gray-700/50 transition-colors">
                            <Icon icon="lucide:more-horizontal" className="w-4 h-4 text-gray-400" />
                        </div>
                    </ChatDropdown>
                </div>
            </button>

            {/* Modal */}

            {modalAberto &&
                typeof document !== "undefined" &&
                createPortal(
                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
                        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 max-w-sm w-full mx-4">
                            <h3 className="text-center text-lg font-semibold text-white mb-2">
                                Renomear Conversa
                            </h3>
                            <input
                                autoFocus
                                value={novoNome}
                                onChange={(e) => setNovoNome(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && salvar()}
                                className="w-full bg-gray-700 text-white p-2 rounded mb-4"
                                placeholder="Digite o novo nome"
                            />
                            <div className="flex gap-3">
                                <button
                                    onClick={() => setModalAberto(false)}
                                    className="flex-1 p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={salvar}
                                    className="flex-1 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                                >
                                    Salvar
                                </button>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </>
    );
}
