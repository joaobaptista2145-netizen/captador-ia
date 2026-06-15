"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Disponibilidade = {
  id: string;
  data: string;
  hora: string;
  disponivel: boolean;
};

export default function DisponibilidadePage() {
  const router = useRouter();

  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [loading, setLoading] = useState(false);
  const [horarios, setHorarios] = useState<
    Disponibilidade[]
  >([]);

  async function carregarHorarios() {
    const { data } = await supabase
      .from("disponibilidade")
      .select("*")
      .order("data", {
        ascending: true,
      });

    setHorarios(data || []);
  }

  useEffect(() => {
    carregarHorarios();
  }, []);

  async function liberarHorario(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const { error } = await supabase
      .from("disponibilidade")
      .insert([
        {
          data,
          hora,
          disponivel: true,
        },
      ]);

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    setData("");
    setHora("");

    await carregarHorarios();

    alert("Horário liberado.");

    setLoading(false);
  }

  async function bloquearHorario(
    dataSelecionada: string,
    horaSelecionada: string
  ) {
    const { error } = await supabase
      .from("disponibilidade")
      .update({
        disponivel: false,
      })
      .eq("data", dataSelecionada)
      .eq("hora", horaSelecionada);

    if (error) {
      alert(error.message);
      return;
    }

    await carregarHorarios();
  }

  async function liberarNovamente(
    dataSelecionada: string,
    horaSelecionada: string
  ) {
    const { error } = await supabase
      .from("disponibilidade")
      .update({
        disponivel: true,
      })
      .eq("data", dataSelecionada)
      .eq("hora", horaSelecionada);

    if (error) {
      alert(error.message);
      return;
    }

    await carregarHorarios();
  }

  async function excluirHorario(id: string) {
    const { error } = await supabase
      .from("disponibilidade")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    await carregarHorarios();
  }

  return (
    <main className="min-h-screen bg-black">
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          Disponibilidade
        </h1>

        <p className="text-zinc-400 mt-2">
          Controle todos os horários que a IA
          poderá utilizar para marcar visitas.
        </p>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        <div
          className="
            xl:col-span-1
            bg-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-8
          "
        >
          <h2 className="text-2xl font-semibold text-white mb-6">
            Liberar Horário
          </h2>

          <form
            onSubmit={liberarHorario}
            className="space-y-4"
          >
            <div>
              <label className="block text-zinc-400 mb-2">
                Data
              </label>

              <input
                type="date"
                value={data}
                onChange={(e) =>
                  setData(e.target.value)
                }
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-black
                  border
                  border-zinc-800
                  text-white
                "
                required
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-2">
                Horário
              </label>

              <input
                type="time"
                value={hora}
                onChange={(e) =>
                  setHora(e.target.value)
                }
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-black
                  border
                  border-zinc-800
                  text-white
                "
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                bg-yellow-500
                text-black
                py-4
                rounded-xl
                font-bold
                hover:bg-yellow-400
              "
            >
              {loading
                ? "Salvando..."
                : "Liberar Horário"}
            </button>

            <button
              type="button"
              onClick={() =>
                router.push("/calendario")
              }
              className="
                w-full
                bg-zinc-900
                border
                border-zinc-800
                text-white
                py-4
                rounded-xl
                font-bold
              "
            >
              Voltar ao Calendário
            </button>
          </form>
        </div>

        <div
          className="
            xl:col-span-2
            bg-zinc-950
            border
            border-zinc-800
            rounded-3xl
            p-8
          "
        >
          <h2 className="text-2xl font-semibold text-white mb-6">
            Horários Cadastrados
          </h2>

          {horarios.length === 0 && (
            <div className="text-zinc-500">
              Nenhum horário cadastrado.
            </div>
          )}

          <div className="space-y-4">
            {horarios.map((item) => (
              <div
                key={item.id}
                className="
                  bg-black
                  border
                  border-zinc-800
                  rounded-2xl
                  p-5
                  flex
                  flex-col
                  xl:flex-row
                  xl:items-center
                  xl:justify-between
                  gap-4
                "
              >
                <div>
                  <p className="text-white font-bold text-lg">
                    {new Date(
                      item.data
                    ).toLocaleDateString("pt-BR")}
                  </p>

                  <p className="text-zinc-400">
                    {item.hora}
                  </p>
                </div>

                <div>
                  {item.disponivel ? (
                    <span
                      className="
                        bg-green-500/20
                        text-green-400
                        px-4
                        py-2
                        rounded-full
                        font-semibold
                      "
                    >
                      Disponível
                    </span>
                  ) : (
                    <span
                      className="
                        bg-red-500/20
                        text-red-400
                        px-4
                        py-2
                        rounded-full
                        font-semibold
                      "
                    >
                      Indisponível
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  {item.disponivel ? (
                    <button
                      onClick={() =>
                        bloquearHorario(
                          item.data,
                          item.hora
                        )
                      }
                      className="
                        bg-red-600
                        hover:bg-red-500
                        px-4
                        py-2
                        rounded-xl
                        font-semibold
                      "
                    >
                      Bloquear
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        liberarNovamente(
                          item.data,
                          item.hora
                        )
                      }
                      className="
                        bg-green-600
                        hover:bg-green-500
                        px-4
                        py-2
                        rounded-xl
                        font-semibold
                      "
                    >
                      Liberar
                    </button>
                  )}

                  <button
                    onClick={() =>
                      excluirHorario(item.id)
                    }
                    className="
                      bg-zinc-800
                      hover:bg-zinc-700
                      px-4
                      py-2
                      rounded-xl
                      font-semibold
                    "
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}