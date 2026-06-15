"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import KanbanCard from "./KanbanCard";

type Props = {
  id: string;
  titulo: string;
  cor: string;
  imoveis: any[];
};

export default function KanbanColumn({
  id,
  titulo,
  cor,
  imoveis,
}: Props) {
  const { setNodeRef, isOver } =
    useDroppable({
      id,
    });

  return (
    <div
      ref={setNodeRef}
      className={`
        rounded-3xl
        p-4

        flex-none
        w-[280px]
        min-w-[280px]
        max-w-[280px]

        border
        transition-all
        duration-300

        ${
          isOver
            ? "border-yellow-500 bg-zinc-900 shadow-[0_0_20px_rgba(234,179,8,0.15)]"
            : "border-zinc-800 bg-zinc-950"
        }
      `}
    >
      <div
        className="
          flex
          items-center
          justify-between
          mb-4
          gap-3
        "
      >
        <h2
          className="
            text-lg
            font-bold
            text-white
            truncate
          "
        >
          {titulo}
        </h2>

        <span
          className="
            text-zinc-400
            text-base
            font-semibold
            flex-shrink-0
          "
        >
          {imoveis.length}
        </span>
      </div>

      <SortableContext
        items={imoveis.map((imovel) =>
          String(imovel.id)
        )}
        strategy={
          verticalListSortingStrategy
        }
      >
        <div className="space-y-3">
          {imoveis.map((imovel) => (
            <KanbanCard
              key={imovel.id}
              imovel={imovel}
            />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}