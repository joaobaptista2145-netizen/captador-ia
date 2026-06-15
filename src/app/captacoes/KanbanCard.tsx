"use client";

import Link from "next/link";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

type Props = {
  imovel: any;
};

export default function KanbanCard({
  imovel,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: String(imovel.id),
  });

  const style = {
    transform: CSS.Transform.toString(
      transform
    ),
    transition,
    opacity: isDragging ? 0.85 : 1,
    zIndex: isDragging ? 999 : 1,
    cursor: isDragging
      ? "grabbing"
      : "grab",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        bg-black
        border
        rounded-2xl
        overflow-hidden
        transition-all
        duration-300
        select-none

        ${
          isDragging
            ? `
              border-yellow-500
              shadow-[0_0_35px_rgba(234,179,8,0.35)]
              scale-[1.02]
            `
            : `
              border-zinc-800
              hover:border-yellow-500
              hover:shadow-[0_0_20px_rgba(234,179,8,0.15)]
            `
        }
      `}
    >
      {imovel.foto_principal ? (
        <img
          src={imovel.foto_principal}
          alt={imovel.titulo}
          draggable={false}
          className="
            w-full
            h-36
            object-cover
            pointer-events-none
            select-none
          "
        />
      ) : (
        <div
          className="
            h-36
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

      <div className="p-4">
        <h3
          className="
            text-base
            font-bold
            text-white
            leading-tight
            mb-2
            break-words
          "
        >
          {imovel.titulo}
        </h3>

        <p className="text-zinc-400 text-sm">
          📍 {imovel.cidade}
        </p>

        <p
          className="
            text-yellow-500
            text-lg
            font-bold
            mt-3
          "
        >
          R${" "}
          {Number(
            imovel.valor || 0
          ).toLocaleString("pt-BR")}
        </p>
      </div>

      <div className="px-4 pb-4">
        <Link
          href={`/imoveis/${imovel.id}`}
          onPointerDown={(e) =>
            e.stopPropagation()
          }
          className="
            flex
            items-center
            justify-center
            h-10
            rounded-xl
            bg-yellow-500
            text-black
            font-bold
            text-sm
            hover:bg-yellow-400
            transition
          "
        >
          Editar
        </Link>
      </div>
    </div>
  );
}