"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Imovel = {
  id: string;
  titulo: string;
  cidade: string;
  valor: number;
  foto_principal?: string;
  captacao_status?: string;
};

export default function ImoveisPage() {
  const [imoveis, setImoveis] =
    useState<Imovel[]>([]);

  const [busca, setBusca] =
    useState("");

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

    setImoveis(
      (data as Imovel[]) || []
    );
  }

  const imoveisFiltrados =
    useMemo(() => {
      return imoveis.filter(
        (imovel) =>
          imovel.titulo
            ?.toLowerCase()
            .includes(
              busca.toLowerCase()
            ) ||
          imovel.cidade
            ?.toLowerCase()
            .includes(
              busca.toLowerCase()
            )
      );
    }, [imoveis, busca]);

  const totalImoveis =
    imoveis.length;

  const captados =
    imoveis.filter(
      (item) =>
        item.captacao_status ===
        "captado"
    ).length;

  const disponiveis =
    imoveis.filter(
      (item) =>
        !item.captacao_status ||
        item.captacao_status ===
          "disponivel"
    ).length;

  const valorTotal =
    imoveis.reduce(
      (acc, item) =>
        acc +
        Number(item.valor || 0),
      0
    );

  function corStatus(
    status?: string
  ) {
    switch (status) {
      case "captado":
        return "bg-emerald-500 text-white";

      case "proposta":
        return "bg-green-500 text-white";

      case "visita":
        return "bg-orange-500 text-white";

      case "interessado":
        return "bg-purple-500 text-white";

      case "em_contato":
        return "bg-blue-500 text-white";

      default:
        return "bg-yellow-500 text-black";
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-5xl font-bold text-white">
            Imóveis
          </h1>

          <p className="text-zinc-400 mt-2">
            Gestão completa dos imóveis
            cadastrados
          </p>
        </div>

        <Link
          href="/imoveis/novo"
          className="
            bg-yellow-500
            text-black
            px-6
            py-3
            rounded-2xl
            font-bold
            hover:bg-yellow-400
            transition
          "
        >
          + Novo Imóvel
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <div
          className="
            bg-gradient-to-br
            from-zinc-900
            to-black
            border
            border-zinc-800
            rounded-3xl
            p-6
          "
        >
          <p className="text-zinc-500 text-sm uppercase tracking-widest">
            Total Imóveis
          </p>

          <p className="text-5xl font-bold text-white mt-4">
            {totalImoveis}
          </p>
        </div>

        <div
          className="
            bg-gradient-to-br
            from-zinc-900
            to-black
            border
            border-zinc-800
            rounded-3xl
            p-6
          "
        >
          <p className="text-zinc-500 text-sm uppercase tracking-widest">
            Disponíveis
          </p>

          <p className="text-5xl font-bold text-yellow-500 mt-4">
            {disponiveis}
          </p>
        </div>

        <div
          className="
            bg-gradient-to-br
            from-zinc-900
            to-black
            border
            border-zinc-800
            rounded-3xl
            p-6
          "
        >
          <p className="text-zinc-500 text-sm uppercase tracking-widest">
            Captados
          </p>

          <p className="text-5xl font-bold text-emerald-500 mt-4">
            {captados}
          </p>
        </div>

        <div
          className="
            bg-gradient-to-br
            from-zinc-900
            to-black
            border
            border-zinc-800
            rounded-3xl
            p-6
          "
        >
          <p className="text-zinc-500 text-sm uppercase tracking-widest">
            Valor Total
          </p>

          <p className="text-3xl font-bold text-white mt-4">
            R${" "}
            {valorTotal.toLocaleString(
              "pt-BR"
            )}
          </p>
        </div>
      </div>

      <div
        className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-6
          mb-6
        "
      >
        <input
          type="text"
          placeholder="Buscar imóvel..."
          value={busca}
          onChange={(e) =>
            setBusca(e.target.value)
          }
          className="
            w-full
            bg-black
            border
            border-zinc-700
            rounded-2xl
            px-4
            py-3
            text-white
            outline-none
            focus:border-yellow-500
          "
        />
      </div>

      <div
        className="
          bg-zinc-900
          rounded-3xl
          overflow-hidden
          border
          border-zinc-800
        "
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="p-5 text-left">
                Foto
              </th>

              <th className="p-5 text-left">
                Título
              </th>

              <th className="p-5 text-left">
                Cidade
              </th>

              <th className="p-5 text-left">
                Valor
              </th>

              <th className="p-5 text-left">
                Status
              </th>

              <th className="p-5 text-left">
                Ações
              </th>
            </tr>
          </thead>

          <tbody>
            {imoveisFiltrados.map(
              (imovel) => (
                <tr
                  key={imovel.id}
                  className="
                    border-b
                    border-zinc-800
                    hover:bg-zinc-800/40
                    transition
                  "
                >
                  <td className="p-5">
                    {imovel.foto_principal ? (
                      <img
                        src={
                          imovel.foto_principal
                        }
                        alt={
                          imovel.titulo
                        }
                        className="
                          w-28
                          h-20
                          object-cover
                          rounded-xl
                          border
                          border-zinc-700
                        "
                      />
                    ) : (
                      <div
                        className="
                          w-28
                          h-20
                          rounded-xl
                          bg-zinc-800
                          flex
                          items-center
                          justify-center
                          text-zinc-500
                          text-xs
                        "
                      >
                        Sem foto
                      </div>
                    )}
                  </td>

                  <td className="p-5 font-semibold">
                    {imovel.titulo}
                  </td>

                  <td className="p-5">
                    {imovel.cidade}
                  </td>

                  <td className="p-5 font-bold">
                    R${" "}
                    {Number(
                      imovel.valor
                    ).toLocaleString(
                      "pt-BR"
                    )}
                  </td>

                  <td className="p-5">
                    <span
                      className={`
                        px-4
                        py-2
                        rounded-full
                        text-sm
                        font-bold
                        ${corStatus(
                          imovel.captacao_status
                        )}
                      `}
                    >
                      {imovel.captacao_status ||
                        "disponivel"}
                    </span>
                  </td>

                  <td className="p-5">
                    <Link
                      href={`/imoveis/${imovel.id}`}
                      className="
                        bg-yellow-500
                        text-black
                        px-4
                        py-2
                        rounded-xl
                        font-bold
                        hover:bg-yellow-400
                        transition
                      "
                    >
                      Editar
                    </Link>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {imoveisFiltrados.length ===
          0 && (
          <div className="p-10 text-center text-zinc-500">
            Nenhum imóvel encontrado.
          </div>
        )}
      </div>
    </div>
  );
}