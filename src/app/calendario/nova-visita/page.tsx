"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function NovaVisitaPage() {
  const router = useRouter();

  const [titulo, setTitulo] = useState("");
  const [cliente, setCliente] = useState("");
  const [telefone, setTelefone] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [loading, setLoading] = useState(false);

  async function salvarVisita(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const { data: horarioBloqueado } =
      await supabase
        .from("disponibilidade")
        .select("*")
        .eq("data", data)
        .eq("hora", hora)
        .eq("disponivel", false)
        .maybeSingle();

    if (horarioBloqueado) {
      alert(
        "Este horário está marcado como indisponível."
      );

      setLoading(false);
      return;
    }

    const { data: horarioExistente } =
      await supabase
        .from("agenda")
        .select("*")
        .eq("data", data)
        .eq("hora", hora)
        .maybeSingle();

    if (horarioExistente) {
      alert(
        "Já existe uma visita agendada neste horário."
      );

      setLoading(false);
      return;
    }

    const { error } = await supabase
      .from("agenda")
      .insert([
        {
          titulo,
          cliente,
          telefone,
          data,
          hora,
          status: "agendado",
        },
      ]);

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    alert("Visita agendada com sucesso!");

    router.push("/calendario");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-black">
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          Nova Visita
        </h1>

        <p className="text-zinc-400 mt-2">
          Agende uma nova visita para um imóvel
        </p>
      </div>

      <div
        className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-8
          max-w-5xl
        "
      >
        <form
          onSubmit={salvarVisita}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-zinc-400 mb-2">
                Imóvel / Título da Visita
              </label>

              <input
                value={titulo}
                onChange={(e) =>
                  setTitulo(e.target.value)
                }
                placeholder="Apartamento Centro"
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
                Cliente
              </label>

              <input
                value={cliente}
                onChange={(e) =>
                  setCliente(e.target.value)
                }
                placeholder="Nome do cliente"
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
                Telefone
              </label>

              <input
                value={telefone}
                onChange={(e) =>
                  setTelefone(e.target.value)
                }
                placeholder="(11) 99999-9999"
                className="
                  w-full
                  p-4
                  rounded-xl
                  bg-black
                  border
                  border-zinc-800
                  text-white
                "
              />
            </div>

            <div>
              <label className="block text-zinc-400 mb-2">
                Data da Visita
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
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="
                bg-yellow-500
                text-black
                px-8
                py-4
                rounded-xl
                font-bold
                hover:bg-yellow-400
                disabled:opacity-50
              "
            >
              {loading
                ? "Salvando..."
                : "Agendar Visita"}
            </button>

            <button
              type="button"
              onClick={() =>
                router.push("/calendario")
              }
              className="
                bg-zinc-900
                border
                border-zinc-800
                text-white
                px-8
                py-4
                rounded-xl
                font-bold
              "
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}