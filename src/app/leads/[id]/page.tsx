"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function EditarLeadPage() {
  const params = useParams();
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [interesse, setInteresse] = useState("");
  const [status, setStatus] = useState("novo");

  useEffect(() => {
    async function carregarLead() {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        alert("Lead não encontrado");
        return;
      }

      setNome(data.nome || "");
      setTelefone(data.telefone || "");
      setEmail(data.email || "");
      setInteresse(data.interesse || "");
      setStatus(data.status || "novo");
    }

    carregarLead();
  }, [params.id]);

  async function salvarLead(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const { error } = await supabase
      .from("leads")
      .update({
        nome,
        telefone,
        email,
        interesse,
        status,
      })
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Lead atualizado com sucesso!");
    router.push("/leads");
  }

  async function excluirLead() {
    const confirmar = confirm(
      "Deseja realmente excluir este lead?"
    );

    if (!confirmar) return;

    const { error } = await supabase
      .from("leads")
      .delete()
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Lead excluído!");
    router.push("/leads");
  }

  return (
    <div>
      <h1 className="text-5xl font-bold mb-8">
        Editar Lead
      </h1>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-4xl">
        <form
          onSubmit={salvarLead}
          className="space-y-4"
        >
          <input
            value={nome}
            onChange={(e) =>
              setNome(e.target.value)
            }
            placeholder="Nome"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={telefone}
            onChange={(e) =>
              setTelefone(e.target.value)
            }
            placeholder="Telefone"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Email"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={interesse}
            onChange={(e) =>
              setInteresse(e.target.value)
            }
            placeholder="Interesse"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          >
            <option value="novo">Novo</option>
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

          <div className="flex gap-4">
            <button
              type="submit"
              className="
                bg-yellow-500
                text-black
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              Salvar
            </button>

            <button
              type="button"
              onClick={excluirLead}
              className="
                bg-red-600
                text-white
                px-6
                py-3
                rounded-xl
                font-semibold
              "
            >
              Excluir
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}