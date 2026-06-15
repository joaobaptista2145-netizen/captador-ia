"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Proprietario = {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  status: string;
};

export default function ProprietariosPage() {
  const [proprietarios, setProprietarios] =
    useState<Proprietario[]>([]);

  const [busca, setBusca] =
    useState("");

  useEffect(() => {
    carregarProprietarios();
  }, []);

  async function carregarProprietarios() {
    const { data } = await supabase
      .from("proprietarios")
      .select("*");

    setProprietarios(
      (data as Proprietario[]) || []
    );
  }

  const proprietariosFiltrados =
    useMemo(() => {
      return proprietarios.filter(
        (proprietario) =>
          proprietario.nome
            ?.toLowerCase()
            .includes(
              busca.toLowerCase()
            ) ||
          proprietario.cpf
            ?.toLowerCase()
            .includes(
              busca.toLowerCase()
            ) ||
          proprietario.telefone
            ?.toLowerCase()
            .includes(
              busca.toLowerCase()
            )
      );
    }, [proprietarios, busca]);

  const total =
    proprietarios.length;

  const comCpf =
    proprietarios.filter(
      (item) =>
        item.cpf &&
        item.cpf.trim() !== ""
    ).length;

  const comTelefone =
    proprietarios.filter(
      (item) =>
        item.telefone &&
        item.telefone.trim() !== ""
    ).length;

  const novos =
    proprietarios.filter(
      (item) =>
        item.status === "novo"
    ).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-5xl font-bold text-white">
            Proprietários
          </h1>

          <p className="text-zinc-400 mt-2">
            Gestão completa dos
            proprietários cadastrados
          </p>
        </div>

        <Link
          href="/proprietarios/novo"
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
          + Novo Proprietário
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
            Total
          </p>

          <p className="text-5xl font-bold text-white mt-4">
            {total}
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
            Com CPF
          </p>

          <p className="text-5xl font-bold text-yellow-500 mt-4">
            {comCpf}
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
            Com Telefone
          </p>

          <p className="text-5xl font-bold text-white mt-4">
            {comTelefone}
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
            Novos
          </p>

          <p className="text-5xl font-bold text-yellow-500 mt-4">
            {novos}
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
          placeholder="Buscar proprietário..."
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
            focus:border-yellow-500
            outline-none
          "
        />
      </div>

      <div
        className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          overflow-hidden
        "
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="text-left p-6">
                Nome
              </th>

              <th className="text-left p-6">
                CPF
              </th>

              <th className="text-left p-6">
                Telefone
              </th>

              <th className="text-left p-6">
                Status
              </th>

              <th className="text-left p-6">
                Ações
              </th>
            </tr>
          </thead>

          <tbody>
            {proprietariosFiltrados.map(
              (
                proprietario
              ) => (
                <tr
                  key={
                    proprietario.id
                  }
                  className="
                    border-b
                    border-zinc-800
                    hover:bg-zinc-800/40
                    transition
                  "
                >
                  <td className="p-6">
                    {
                      proprietario.nome
                    }
                  </td>

                  <td className="p-6">
                    {
                      proprietario.cpf
                    }
                  </td>

                  <td className="p-6">
                    {
                      proprietario.telefone
                    }
                  </td>

                  <td className="p-6">
                    <span
                      className="
                        bg-yellow-500
                        text-black
                        px-4
                        py-2
                        rounded-full
                        font-bold
                        text-sm
                      "
                    >
                      {
                        proprietario.status
                      }
                    </span>
                  </td>

                  <td className="p-6">
                    <Link
                      href={`/proprietarios/${proprietario.id}`}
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
                      Ver
                    </Link>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {proprietariosFiltrados.length ===
          0 && (
          <div className="p-10 text-center text-zinc-500">
            Nenhum proprietário
            encontrado.
          </div>
        )}
      </div>
    </div>
  );
}