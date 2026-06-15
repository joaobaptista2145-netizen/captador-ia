"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function NovoLeadPage() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [interesse, setInteresse] = useState("");

  async function salvarLead(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const { error } = await supabase
      .from("leads")
      .insert([
        {
          nome,
          telefone,
          email,
          interesse,
        },
      ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Lead cadastrado com sucesso!");

    router.push("/leads");
  }

  return (
    <div>
      <h1 className="text-5xl font-bold mb-8">
        Novo Lead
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
          onSubmit={salvarLead}
          className="space-y-4"
        >
          <input
            value={nome}
            onChange={(e) =>
              setNome(e.target.value)
            }
            placeholder="Nome"
            className="
              w-full
              p-3
              rounded-xl
              bg-black
              border
              border-zinc-700
            "
            required
          />

          <input
            value={telefone}
            onChange={(e) =>
              setTelefone(e.target.value)
            }
            placeholder="Telefone"
            className="
              w-full
              p-3
              rounded-xl
              bg-black
              border
              border-zinc-700
            "
          />

          <input
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Email"
            className="
              w-full
              p-3
              rounded-xl
              bg-black
              border
              border-zinc-700
            "
          />

          <textarea
            value={interesse}
            onChange={(e) =>
              setInteresse(e.target.value)
            }
            placeholder="Interesse do lead"
            rows={5}
            className="
              w-full
              p-3
              rounded-xl
              bg-black
              border
              border-zinc-700
            "
          />

          <button
            type="submit"
            className="
              bg-yellow-500
              text-black
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:bg-yellow-400
            "
          >
            Salvar Lead
          </button>
        </form>
      </div>
    </div>
  );
}