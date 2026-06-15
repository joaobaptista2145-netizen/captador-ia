"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function NovoProprietarioPage() {
  const [nome, setNome] =
    useState("");

  const [cpf, setCpf] =
    useState("");

  const [telefone, setTelefone] =
    useState("");

  const router = useRouter();

  async function salvarProprietario(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const { error } =
      await supabase
        .from(
          "proprietarios"
        )
        .insert([
          {
            nome,
            cpf,
            telefone,
            status: "novo",
          },
        ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert(
      "Proprietário cadastrado com sucesso!"
    );

    router.push(
      "/proprietarios"
    );
  }

  return (
    <div>
      <h1 className="text-5xl font-bold text-white mb-8">
        Novo Proprietário
      </h1>

      <div
        className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-8
          max-w-4xl
        "
      >
        <form
          onSubmit={
            salvarProprietario
          }
          className="space-y-5"
        >
          <input
            value={nome}
            onChange={(e) =>
              setNome(
                e.target.value
              )
            }
            placeholder="Nome"
            required
            className="
              w-full
              p-4
              rounded-2xl
              bg-black
              border
              border-zinc-700
              text-white
            "
          />

          <input
            value={cpf}
            onChange={(e) =>
              setCpf(
                e.target.value
              )
            }
            placeholder="CPF"
            className="
              w-full
              p-4
              rounded-2xl
              bg-black
              border
              border-zinc-700
              text-white
            "
          />

          <input
            value={telefone}
            onChange={(e) =>
              setTelefone(
                e.target.value
              )
            }
            placeholder="Telefone"
            className="
              w-full
              p-4
              rounded-2xl
              bg-black
              border
              border-zinc-700
              text-white
            "
          />

          <button
            type="submit"
            className="
              bg-yellow-500
              text-black
              px-8
              py-3
              rounded-2xl
              font-bold
              hover:bg-yellow-400
              transition
            "
          >
            Salvar Proprietário
          </button>
        </form>
      </div>
    </div>
  );
}