"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Proprietario = {
  id: string;
  nome: string;
};

export default function NovoImovelPage() {
  const [proprietarios, setProprietarios] = useState<Proprietario[]>([]);

  const [titulo, setTitulo] = useState("");
  const [endereco, setEndereco] = useState("");
  const [cidade, setCidade] = useState("");
  const [bairro, setBairro] = useState("");
  const [valor, setValor] = useState("");
  const [quartos, setQuartos] = useState("");
  const [banheiros, setBanheiros] = useState("");
  const [vagas, setVagas] = useState("");
  const [descricao, setDescricao] = useState("");
  const [proprietarioId, setProprietarioId] = useState("");

  useEffect(() => {
    async function carregarProprietarios() {
      const { data, error } = await supabase
        .from("proprietarios")
        .select("id, nome")
        .order("nome");

      if (error) {
        console.error(error);
        return;
      }

      setProprietarios(data || []);
    }

    carregarProprietarios();
  }, []);

  async function salvarImovel(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const { error } = await supabase
      .from("imoveis")
      .insert([
        {
          proprietario_id: proprietarioId,
          titulo,
          endereco,
          cidade,
          bairro,
          valor: valor ? Number(valor) : null,
          quartos: quartos ? Number(quartos) : 0,
          banheiros: banheiros ? Number(banheiros) : 0,
          vagas: vagas ? Number(vagas) : 0,
          descricao,
        },
      ]);

    if (error) {
      console.error(error);
      alert(error.message);
      return;
    }

    alert("Imóvel cadastrado com sucesso!");

    setTitulo("");
    setEndereco("");
    setCidade("");
    setBairro("");
    setValor("");
    setQuartos("");
    setBanheiros("");
    setVagas("");
    setDescricao("");
    setProprietarioId("");
  }

  return (
    <div>
      <h1 className="text-5xl font-bold mb-8">
        Novo Imóvel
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
          onSubmit={salvarImovel}
          className="space-y-4"
        >
          <select
            value={proprietarioId}
            onChange={(e) =>
              setProprietarioId(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
            required
          >
            <option value="">
              Selecione o proprietário
            </option>

            {proprietarios.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>

          <input
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Título do imóvel"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
            required
          />

          <input
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            placeholder="Endereço"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            placeholder="Cidade"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={bairro}
            onChange={(e) => setBairro(e.target.value)}
            placeholder="Bairro"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="Valor"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <div className="grid grid-cols-3 gap-4">
            <input
              value={quartos}
              onChange={(e) => setQuartos(e.target.value)}
              placeholder="Quartos"
              className="p-3 rounded-xl bg-black border border-zinc-700"
            />

            <input
              value={banheiros}
              onChange={(e) => setBanheiros(e.target.value)}
              placeholder="Banheiros"
              className="p-3 rounded-xl bg-black border border-zinc-700"
            />

            <input
              value={vagas}
              onChange={(e) => setVagas(e.target.value)}
              placeholder="Vagas"
              className="p-3 rounded-xl bg-black border border-zinc-700"
            />
          </div>

          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descrição"
            rows={5}
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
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
            Salvar Imóvel
          </button>
        </form>
      </div>
    </div>
  );
}