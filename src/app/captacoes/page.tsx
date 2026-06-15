"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  DndContext,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  closestCorners,
} from "@dnd-kit/core";

import KanbanColumn from "./KanbanColumn";

type Imovel = {
  id: string;
  titulo: string;
  cidade: string;
  valor: number;
  foto_principal?: string;
  captacao_status?: string;
};

const STATUS = [
  {
    id: "disponivel",
    titulo: "Disponível",
    cor: "text-yellow-500",
  },
  {
    id: "em_contato",
    titulo: "Em Contato",
    cor: "text-blue-500",
  },
  {
    id: "interessado",
    titulo: "Interessado",
    cor: "text-purple-500",
  },
  {
    id: "visita",
    titulo: "Visita",
    cor: "text-orange-500",
  },
  {
    id: "proposta",
    titulo: "Proposta",
    cor: "text-green-500",
  },
  {
    id: "captado",
    titulo: "Captado",
    cor: "text-emerald-500",
  },
];

const STATUS_IDS = STATUS.map(
  (status) => status.id
);

export default function CaptacoesPage() {
  const [imoveis, setImoveis] = useState<
    Imovel[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  const [activeId, setActiveId] =
    useState<string | null>(null);

  useEffect(() => {
    carregarImoveis();
  }, []);

  async function carregarImoveis() {
    const { data } = await supabase
      .from("imoveis")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    setImoveis((data as Imovel[]) || []);
    setLoading(false);
  }

  function handleDragStart(
    event: DragStartEvent
  ) {
    setActiveId(String(event.active.id));
  }

  async function handleDragEnd(
    event: DragEndEvent
  ) {
    const { active, over } = event;

    setActiveId(null);

    if (!over) return;

    const imovelId = String(active.id);

    const novoStatus = String(over.id);

    if (!STATUS_IDS.includes(novoStatus)) {
      return;
    }

    const imovelAtual = imoveis.find(
      (i) => String(i.id) === imovelId
    );

    if (!imovelAtual) return;

    const statusAtual =
      imovelAtual.captacao_status ||
      "disponivel";

    if (statusAtual === novoStatus) {
      return;
    }

    setImoveis((prev) =>
      prev.map((item) =>
        String(item.id) === imovelId
          ? {
              ...item,
              captacao_status:
                novoStatus,
            }
          : item
      )
    );

    const { error } = await supabase
      .from("imoveis")
      .update({
        captacao_status: novoStatus,
      })
      .eq("id", imovelId);

    if (error) {
      alert(error.message);
      carregarImoveis();
    }
  }

  const activeImovel = imoveis.find(
    (item) => String(item.id) === activeId
  );

  if (loading) {
    return (
      <div className="text-white">
        Carregando...
      </div>
    );
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-6xl font-bold">
          Pipeline de Captação
        </h1>

        <p className="text-zinc-400 mt-3 text-lg">
          Arraste os imóveis entre as
          etapas do funil
        </p>
      </div>

      <DndContext
        collisionDetection={
          closestCorners
        }
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="overflow-x-auto pb-8">
          <div className="flex w-max gap-8">
            {STATUS.map((status) => {
              const itens =
                imoveis.filter(
                  (item) =>
                    (
                      item.captacao_status ||
                      "disponivel"
                    ) === status.id
                );

              return (
                <KanbanColumn
                  key={status.id}
                  id={status.id}
                  titulo={status.titulo}
                  cor={status.cor}
                  imoveis={itens}
                />
              );
            })}
          </div>
        </div>

        <DragOverlay>
          {activeImovel ? (
            <div
              className="
                w-[420px]
                bg-black
                border
                border-yellow-500
                rounded-3xl
                overflow-hidden
                shadow-[0_0_40px_rgba(234,179,8,0.35)]
                rotate-2
              "
            >
              {activeImovel.foto_principal ? (
                <img
                  src={
                    activeImovel.foto_principal
                  }
                  alt={
                    activeImovel.titulo
                  }
                  className="
                    w-full
                    h-48
                    object-cover
                  "
                />
              ) : (
                <div
                  className="
                    h-48
                    bg-zinc-800
                    flex
                    items-center
                    justify-center
                    text-zinc-500
                  "
                >
                  Sem Foto
                </div>
              )}

              <div className="p-5">
                <h3 className="text-lg font-bold text-white">
                  {activeImovel.titulo}
                </h3>

                <p className="text-zinc-400 mt-2">
                  📍{" "}
                  {activeImovel.cidade}
                </p>

                <p className="text-yellow-500 text-xl font-bold mt-4">
                  R${" "}
                  {Number(
                    activeImovel.valor || 0
                  ).toLocaleString(
                    "pt-BR"
                  )}
                </p>
              </div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}