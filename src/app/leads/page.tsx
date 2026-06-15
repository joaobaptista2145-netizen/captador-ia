"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";

type Lead = {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  interesse: string;
  status: string;
  created_at: string;
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] =
    useState("todos");

  useEffect(() => {
    carregarLeads();
  }, []);

  async function carregarLeads() {
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    setLeads((data as Lead[]) || []);
  }

  const leadsFiltrados = useMemo(() => {
    return leads.filter((lead) => {
      const matchBusca =
        lead.nome
          ?.toLowerCase()
          .includes(busca.toLowerCase()) ||
        lead.telefone
          ?.toLowerCase()
          .includes(busca.toLowerCase()) ||
        lead.email
          ?.toLowerCase()
          .includes(busca.toLowerCase());

      const matchStatus =
        filtroStatus === "todos"
          ? true
          : lead.status === filtroStatus;

      return matchBusca && matchStatus;
    });
  }, [leads, busca, filtroStatus]);

  const totalLeads = leads.length;

  const novos = leads.filter(
    (lead) => lead.status === "novo"
  ).length;

  const fechados = leads.filter(
    (lead) => lead.status === "fechado"
  ).length;

  const perdidos = leads.filter(
    (lead) => lead.status === "perdido"
  ).length;

  function corStatus(status: string) {
    switch (status) {
      case "novo":
        return "bg-yellow-500 text-black";

      case "contato":
        return "bg-blue-500 text-white";

      case "visita":
        return "bg-orange-500 text-white";

      case "proposta":
        return "bg-purple-500 text-white";

      case "fechado":
        return "bg-emerald-500 text-white";

      case "perdido":
        return "bg-red-500 text-white";

      default:
        return "bg-zinc-700 text-white";
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-5xl font-bold text-white">
            Leads
          </h1>

          <p className="text-zinc-400 mt-2">
            Gestão completa dos leads da
            operação
          </p>
        </div>

        <Link
          href="/leads/novo"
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
          + Novo Lead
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
            Total Leads
          </p>

          <p className="text-5xl font-bold text-white mt-4">
            {totalLeads}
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
            Fechados
          </p>

          <p className="text-5xl font-bold text-emerald-500 mt-4">
            {fechados}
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
            Perdidos
          </p>

          <p className="text-5xl font-bold text-red-500 mt-4">
            {perdidos}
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
        <div className="flex flex-col lg:flex-row gap-4">
          <input
            type="text"
            placeholder="Buscar lead..."
            value={busca}
            onChange={(e) =>
              setBusca(e.target.value)
            }
            className="
              flex-1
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

          <select
            value={filtroStatus}
            onChange={(e) =>
              setFiltroStatus(
                e.target.value
              )
            }
            className="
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
          >
            <option value="todos">
              Todos os Status
            </option>

            <option value="novo">
              Novo
            </option>

            <option value="contato">
              Contato
            </option>

            <option value="visita">
              Visita
            </option>

            <option value="proposta">
              Proposta
            </option>

            <option value="fechado">
              Fechado
            </option>

            <option value="perdido">
              Perdido
            </option>
          </select>
        </div>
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
                Telefone
              </th>

              <th className="text-left p-6">
                Email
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
            {leadsFiltrados.map((lead) => (
              <tr
                key={lead.id}
                className="
                  border-b
                  border-zinc-800
                  hover:bg-zinc-800/40
                  transition
                "
              >
                <td className="p-6">
                  {lead.nome}
                </td>

                <td className="p-6">
                  {lead.telefone}
                </td>

                <td className="p-6">
                  {lead.email}
                </td>

                <td className="p-6">
                  <span
                    className={`
                      px-4
                      py-2
                      rounded-full
                      font-bold
                      text-sm
                      ${corStatus(
                        lead.status
                      )}
                    `}
                  >
                    {lead.status}
                  </span>
                </td>

                <td className="p-6">
                  <Link
                    href={`/leads/${lead.id}`}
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
            ))}
          </tbody>
        </table>

        {leadsFiltrados.length === 0 && (
          <div className="p-10 text-center text-zinc-500">
            Nenhum lead encontrado.
          </div>
        )}
      </div>
    </div>
  );
}