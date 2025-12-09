// SidebarDrawer.tsx
import { Icon } from "@iconify/react";
import UserDropdown from "../inputs/UserDrodown";
import Scrollbar from "../display/ScrollBar";
import type { Conversa } from "../../types/chat";
import ButtonConversas from "../Buttons/ButtonConversas";

interface SidebarDrawerProps {
  conversasList: Conversa[];
  onNovoChat: () => void;
  onSelecionarConversas?: (id: number) => void;
  conversaAtual?: number;
  onExcluir: (id: number) => void;
  onRenomear: (id: number, novoNome: string) => void;
  onFixar: (id: number) => void;
  onLimpar: (id: number) => void;
}

export default function SidebarDrawer({
  conversasList,
  onNovoChat,
  onSelecionarConversas,
  conversaAtual,
  onExcluir,
  onRenomear,
  onFixar,
  onLimpar
}: SidebarDrawerProps) {
  return (
    <div className="w-80 h-[98vh] my-auto bg-gradient-to-tr from-[rgba(0,0,0,0.9)] to-[rgba(4,18,80,0.8)] backdrop-blur-xl border border-gray-700 flex flex-col shadow-xl rounded-2xl mx-2">
      {/* Header */}
      <div className="p-6 border-b border-gray-700 rounded-t-2xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-[rgb(79,0,0)] flex items-center justify-center shadow-lg">
            <Icon icon="lucide:bot" className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-[rgb(255,2,2)] bg-clip-text text-transparent">
              Kimera
            </h2>
            <p className="text-xs text-gray-400 font-medium">O poder da IA ao seu alcance</p>
          </div>
        </div>
      </div>

      {/* Novo Chat */}
      <div className="p-4">
        <button
          className="flex items-center gap-3 w-full p-4 rounded-xl text-left transition-all duration-200 bg-[#3A7BFF] hover:bg-[#263044] text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border border-blue-400/20 group"
          onClick={onNovoChat}
        >
          <div className="p-1.5 rounded-lg bg-white/20 group-hover:bg-white/30 transition-colors">
            <Icon icon="lucide:plus" className="w-4 h-4" />
          </div>
          <span className="font-semibold">Novo Chat</span>
        </button>
      </div>

      {/* Lista de Conversas */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between px-2 py-3 sticky top-0 z-10">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Conversas</h3>
          <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-full min-w-[20px] text-center">
            {conversasList.length}
          </span>
        </div>

        <Scrollbar className="p-2">
          <div className="space-y-1">
            {conversasList.map((c, index) => (
              <ButtonConversas
                key={c.id}
                conversas={c}
                index={index}
                conversaAtual={conversaAtual}
                onSelecionarConversas={onSelecionarConversas}
                onExcluir={onExcluir}
                onRenomear={onRenomear}
                onFixar={onFixar}
                onLimpar={onLimpar}
              />
            ))}

            {conversasList.length === 0 && (
              <div className="text-center py-8 px-4">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-800/50 border border-gray-700 flex items-center justify-center">
                  <Icon icon="lucide:message-square" className="w-6 h-6 text-gray-500" />
                </div>
                <p className="text-gray-400 text-base font-medium flex justify-center items-center pl-6">
                  Sem conversas <img src="assets/Ghost.gif" width={45} />
                </p>
                <p className="text-gray-500 text-sm mt-1">Inicie um Novo chat para começar sua jornada</p>
              </div>
            )}
          </div>
        </Scrollbar>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 bg-gray-800/50 rounded-b-2xl">
        <UserDropdown>
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/80 border border-gray-700">
            <div className="flex items-center justify-center">
              <img
                src="https://wallpapers-clan.com/wp-content/uploads/2023/02/wizard-art-wallpaper.jpg"
                alt="Navegador"
                className="w-8 h-8 rounded-full object-cover bg-gradient-to-br from-green-500 to-blue-500"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Você</p>
              <p className="text-xs text-gray-400 truncate">Sua conta</p>
            </div>
            <Icon icon="lucide:chevron-down" className="w-4 h-4 text-gray-400" />
          </div>
        </UserDropdown>
      </div>
    </div>
  );
}
