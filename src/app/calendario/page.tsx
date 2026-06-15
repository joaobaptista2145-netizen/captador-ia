"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type Agenda = {
  id: string;
  titulo: string;
  cliente: string;
  telefone: string;
  data: string;
  hora: string;
  status: string;
};

type Disponibilidade = {
  id: string;
  data: string;
  hora: string;
  disponivel: boolean;
};

const HORARIOS = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
];

const NOMES_MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export default function CalendarioPage() {
  const hoje = new Date();

  const [mesAtual, setMesAtual] =
    useState(hoje.getMonth());

  const [anoAtual, setAnoAtual] =
    useState(hoje.getFullYear());

  const [agenda, setAgenda] = useState<
    Agenda[]
  >([]);

  const [disponibilidade, setDisponibilidade] =
    useState<Disponibilidade[]>([]);

  const [diaSelecionado, setDiaSelecionado] =
    useState<number | null>(null);

  const [horaSelecionada, setHoraSelecionada] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  async function carregarDados() {
    setLoading(true);

    const { data: agendaData } =
      await supabase
        .from("agenda")
        .select("*");

    const {
      data: disponibilidadeData,
    } = await supabase
      .from("disponibilidade")
      .select("*");

    setAgenda(agendaData || []);

    setDisponibilidade(
      disponibilidadeData || []
    );

    setLoading(false);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  const diasNoMes = new Date(
    anoAtual,
    mesAtual + 1,
    0
  ).getDate();

  const primeiroDiaDoMes = new Date(
    anoAtual,
    mesAtual,
    1
  ).getDay();

  const offset =
    primeiroDiaDoMes === 0
      ? 6
      : primeiroDiaDoMes - 1;

  const diasCalendario = useMemo(() => {
    const lista = [];

    for (let i = 0; i < offset; i++) {
      lista.push(null);
    }

    for (
      let dia = 1;
      dia <= diasNoMes;
      dia++
    ) {
      lista.push(dia);
    }

    return lista;
  }, [diasNoMes, offset]);

  const dataSelecionada =
    diaSelecionado !== null
      ? `${anoAtual}-${String(
          mesAtual + 1
        ).padStart(2, "0")}-${String(
          diaSelecionado
        ).padStart(2, "0")}`
      : "";

  const horarioAtual = agenda.find(
    (item) =>
      item.data === dataSelecionada &&
      item.hora === horaSelecionada
  );

  async function marcarIndisponivel() {
    if (
      !dataSelecionada ||
      !horaSelecionada
    )
      return;

    const registro =
      disponibilidade.find(
        (d) =>
          d.data === dataSelecionada &&
          d.hora === horaSelecionada
      );

    if (registro) {
      await supabase
        .from("disponibilidade")
        .update({
          disponivel: false,
        })
        .eq("id", registro.id);
    } else {
      await supabase
        .from("disponibilidade")
        .insert([
          {
            data: dataSelecionada,
            hora: horaSelecionada,
            disponivel: false,
          },
        ]);
    }

    carregarDados();
  }

  async function marcarDisponivel() {
    if (
      !dataSelecionada ||
      !horaSelecionada
    )
      return;

    const registro =
      disponibilidade.find(
        (d) =>
          d.data === dataSelecionada &&
          d.hora === horaSelecionada
      );

    if (registro) {
      await supabase
        .from("disponibilidade")
        .update({
          disponivel: true,
        })
        .eq("id", registro.id);
    } else {
      await supabase
        .from("disponibilidade")
        .insert([
          {
            data: dataSelecionada,
            hora: horaSelecionada,
            disponivel: true,
          },
        ]);
    }

    carregarDados();
  }

  function mesAnterior() {
    if (mesAtual === 0) {
      setMesAtual(11);
      setAnoAtual((a) => a - 1);
      return;
    }

    setMesAtual((m) => m - 1);
  }

  function proximoMes() {
    if (mesAtual === 11) {
      setMesAtual(0);
      setAnoAtual((a) => a + 1);
      return;
    }

    setMesAtual((m) => m + 1);
  }

  const visitasHoje = agenda.filter(
    (item) =>
      item.data ===
      new Date()
        .toISOString()
        .split("T")[0]
  ).length;

  const horariosLivres =
    disponibilidade.filter(
      (item) => item.disponivel
    ).length;   const agendamentos = agenda.length;

  return (
    <main className="min-h-screen bg-black">
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-white">
          Calendário
        </h1>

        <p className="text-zinc-400 mt-2">
          Gestão de visitas e disponibilidade da corretora
        </p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Visitas Hoje
          </p>

          <h2 className="text-4xl font-bold text-white mt-3">
            {visitasHoje}
          </h2>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Mês Atual
          </p>

          <h2 className="text-xl font-bold text-white mt-4">
            {NOMES_MESES[mesAtual]}
          </h2>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Horários Livres
          </p>

          <h2 className="text-4xl font-bold text-white mt-3">
            {horariosLivres}
          </h2>
        </div>

        <div className="bg-zinc-950 border border-yellow-500/30 rounded-3xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Agendamentos
          </p>

          <h2 className="text-4xl font-bold text-yellow-500 mt-3">
            {agendamentos}
          </h2>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <Link
          href="/calendario/nova-visita"
          className="
            bg-yellow-500
            text-black
            px-5
            py-3
            rounded-xl
            font-semibold
          "
        >
          Nova Visita
        </Link>

        <Link
          href="/calendario/disponibilidade"
          className="
            bg-zinc-900
            border
            border-zinc-800
            text-white
            px-5
            py-3
            rounded-xl
            font-semibold
          "
        >
          Disponibilidade
        </Link>
      </div>

      <div className="grid xl:grid-cols-4 gap-6">
        <div
          className="
            xl:col-span-3
            bg-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-6
          "
        >
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={mesAnterior}
              className="
                bg-zinc-900
                px-4
                py-2
                rounded-xl
                border
                border-zinc-800
              "
            >
              ←
            </button>

            <h2 className="text-2xl font-bold text-white">
              {NOMES_MESES[mesAtual]} {anoAtual}
            </h2>

            <button
              onClick={proximoMes}
              className="
                bg-zinc-900
                px-4
                py-2
                rounded-xl
                border
                border-zinc-800
              "
            >
              →
            </button>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-3">
            {[
              "SEG",
              "TER",
              "QUA",
              "QUI",
              "SEX",
              "SAB",
              "DOM",
            ].map((dia) => (
              <div
                key={dia}
                className="
                  text-center
                  text-zinc-500
                  text-sm
                  font-semibold
                "
              >
                {dia}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {diasCalendario.map(
              (dia, index) => (
                <button
                  key={index}
                  disabled={!dia}
                  onClick={() =>
                    dia &&
                    setDiaSelecionado(dia)
                  }
                  className={`
                    h-16
                    rounded-xl
                    border
                    transition-all
                    ${
                      diaSelecionado === dia
                        ? "border-yellow-500 bg-yellow-500 text-black font-bold"
                        : "border-zinc-800 bg-black text-white hover:border-yellow-500"
                    }
                  `}
                >
                  {dia}
                </button>
              )
            )}
          </div>
        </div>
                <div
          className="
            bg-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-6
          "
        >
          <h2 className="text-xl font-semibold text-white mb-4">
            Detalhes
          </h2>

          {!diaSelecionado && (
            <p className="text-zinc-500">
              Selecione um dia no calendário
            </p>
          )}

          {diaSelecionado && (
            <>
              <div className="mb-6">
                <p className="text-zinc-400 text-sm">
                  Data selecionada
                </p>

                <p className="text-white text-xl font-bold mt-1">
                  {String(diaSelecionado).padStart(
                    2,
                    "0"
                  )}
                  /
                  {String(
                    mesAtual + 1
                  ).padStart(2, "0")}
                  /{anoAtual}
                </p>
              </div>

              <div className="space-y-2">
                {HORARIOS.map((hora) => {
                  const agendaHora =
                    agenda.find(
                      (item) =>
                        item.data ===
                          dataSelecionada &&
                        item.hora === hora
                    );

                  const disponibilidadeHora =
                    disponibilidade.find(
                      (item) =>
                        item.data ===
                          dataSelecionada &&
                        item.hora === hora
                    );

                  const indisponivel =
                    disponibilidadeHora &&
                    disponibilidadeHora.disponivel ===
                      false;

                  return (
                    <button
                      key={hora}
                      onClick={() =>
                        setHoraSelecionada(hora)
                      }
                      className={`
                        w-full
                        text-left
                        p-3
                        rounded-xl
                        border
                        transition-all
                        ${
                          horaSelecionada ===
                          hora
                            ? "border-yellow-500 bg-yellow-500 text-black"
                            : agendaHora
                            ? "border-blue-500 bg-blue-500/10 text-blue-400"
                            : indisponivel
                            ? "border-red-500 bg-red-500/10 text-red-400"
                            : "border-zinc-800 bg-black text-white"
                        }
                      `}
                    >
                      {hora}
                    </button>
                  );
                })}
              </div>

              {horaSelecionada && (
                <>
                  <div className="mt-6 border-t border-zinc-800 pt-6">
                    <p className="text-zinc-400 text-sm">
                      Horário Selecionado
                    </p>

                    <p className="text-white font-bold text-xl mt-1">
                      {horaSelecionada}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={
                        marcarDisponivel
                      }
                      className="
                        flex-1
                        bg-green-600
                        text-white
                        py-3
                        rounded-xl
                        font-semibold
                      "
                    >
                      Disponível
                    </button>

                    <button
                      onClick={
                        marcarIndisponivel
                      }
                      className="
                        flex-1
                        bg-red-600
                        text-white
                        py-3
                        rounded-xl
                        font-semibold
                      "
                    >
                      Indisponível
                    </button>
                  </div>

                  {horarioAtual && (
                    <div
                      className="
                        mt-6
                        bg-black
                        border
                        border-zinc-800
                        rounded-2xl
                        p-4
                      "
                    >
                      <h3 className="text-white font-bold mb-4">
                        Visita Agendada
                      </h3>

                      <div className="space-y-2">
                        <p className="text-zinc-300">
                          <strong>
                            Imóvel:
                          </strong>{" "}
                          {
                            horarioAtual.titulo
                          }
                        </p>

                        <p className="text-zinc-300">
                          <strong>
                            Cliente:
                          </strong>{" "}
                          {
                            horarioAtual.cliente
                          }
                        </p>

                        <p className="text-zinc-300">
                          <strong>
                            Telefone:
                          </strong>{" "}
                          {
                            horarioAtual.telefone
                          }
                        </p>

                        <p className="text-zinc-300">
                          <strong>
                            Status:
                          </strong>{" "}
                          {
                            horarioAtual.status
                          }
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>

      {loading && (
        <div className="mt-8 text-zinc-500">
          Carregando...
        </div>
      )}
    </main>
  );
}
    