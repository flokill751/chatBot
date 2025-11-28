"use client"

import type React from "react"

import { useState } from "react"
import { createPortal } from "react-dom"
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, } from "@heroui/react"
import { Icon } from "@iconify/react"


interface ChatDropdownProps {
  children?: React.ReactNode
  onExcluir?: (id: number) => void
  conversaId: number
  onFixar?: (index: number) => void
  fixado:boolean
  onLimpar?: (index: number) => void
  onRenomear?: (id: number, nome: string) => void
}

export default function ChatDropdown({ 
  children, 
  onExcluir, 
  conversaId, 
  onRenomear, 
  onFixar,
  fixado = false,
  onLimpar


}: ChatDropdownProps) {

  const [isOpen, setIsOpen] = useState(false)
  const [showConfirmacao, setShowConfirmacao] = useState(false)
  const [acao, setAcao] = useState<"excluir" | null>(null)
  const [estaConversa, setEstaConversa] = useState<number | null>(null)


  // const [limpar, setlimpar] = useState<number | null>(null)>


  const abrirModal = (tipo: "excluir",) => {
    setIsOpen(false)
    setTimeout(() => {
      setAcao(tipo)
      setShowConfirmacao(true)
      setEstaConversa(conversaId ?? null)
    }, 50)
  }

  const fixarDireto = (id: number) => {
    onFixar?.(id)
  }

  const labelFixar = fixado ? "Desfixar conversa" : "Fixar conversa"
  const descfixar = fixado ? "Desfixar conversa" : "Fixar conversa"


  const cancelarExclusao = () => {
    setShowConfirmacao(false)
  }

  const confirmarExclusao = () => {
    if (acao === "excluir" && onExcluir && estaConversa !== null) {
      onExcluir(estaConversa)
    }
    setShowConfirmacao(false)
    setAcao(null)
    setEstaConversa(null)
  }


  return (
    <>
      <Dropdown
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        placement="top-start"
        trigger="press"
        classNames={{
          content: "bg-gradient-to-br from-gray-900 to-blue-950 border border-gray-900 rounded-xl shadow-xl",
        }}
      >
        <DropdownTrigger>
          <div className="cursor-pointer">{children}</div>
        </DropdownTrigger>

        <DropdownMenu
          aria-label="User menu"
          variant="flat"
          className="p-2"
          onAction={(key) => {

            if (key === "delete") {

              abrirModal("excluir")
              setShowConfirmacao(true)
              return

            } if (key === "pin") {
              if (conversaId != null)
                fixarDireto(conversaId)
              return

            } if (key === "brush-cleaning") {
              if (conversaId != null ) {
                onLimpar?.(conversaId)
              }
                return
            } 
            if (key === "pencil-line") {
              setIsOpen(false)
              const novoNome = prompt("Digite o novo nome da conversa:")
              if (novoNome && onRenomear && conversaId != null) {
                onRenomear(conversaId, novoNome)
              }


              return
            }


            setIsOpen(false)
            return

          }

          }

          itemClasses={{
            base: "px-3 py-2 rounded-lg data-[hover=true]:bg-gray-700/50 transition-all duration-200",
            title: "text-sm text-white",
            description: "text-xs text-gray-400",
            shortcut: "text-xs text-gray-500",
          }}
        >
          <DropdownItem
            key="pin"
            startContent={<Icon icon="lucide:pin" className={`w-4 h-4 mr-2 ${fixado ? "text-red-400" : "text-green-400"}`}  />}
            description={descfixar}
          > {labelFixar} </DropdownItem>

          <DropdownItem
            key="pencil-line"
            startContent={<Icon icon="lucide:pencil-line" className="w-4 h-4 text-yellow-300 mr-2" />}
            description="Renomear"
          >Renomear esta conversa
          </DropdownItem>

          <DropdownItem
            key="brush-cleaning"
            startContent={<Icon icon="lucide:brush-cleaning" className="w-4 h-4 text-blue-500 mr-2" />}
            description="Limpar conversa"
          >Limpar esta conversa</DropdownItem>



          <DropdownItem
            key="delete"
            startContent={<Icon icon="lucide:trash-2" className="w-4 h-4 text-red-400 mr-2" />}
            description="Excluir conversa"
          >
            Excluir esta conversa
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>

      {showConfirmacao &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]">
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 max-w-sm mx-4">
              <h3 className="flex items-center justify-center text-lg font-semibold text-white mb-2">
                Confirmar Exclusão
              </h3>
              <p className="text-gray-300 mb-4">Tem certeza que deseja excluir esta conversa?</p>
              <div className="flex gap-3">
                <button
                  onClick={cancelarExclusao}
                  className="flex-1 p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarExclusao}
                  className="flex-1 p-2 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
