"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useParams, useRouter } from "next/navigation";

export default function EditarImovelPage() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [titulo, setTitulo] = useState("");
  const [endereco, setEndereco] = useState("");
  const [cidade, setCidade] = useState("");
  const [bairro, setBairro] = useState("");
  const [valor, setValor] = useState("");
  const [quartos, setQuartos] = useState("");
  const [banheiros, setBanheiros] = useState("");
  const [vagas, setVagas] = useState("");
  const [descricao, setDescricao] = useState("");

  const [captacaoStatus, setCaptacaoStatus] =
    useState("disponivel");

  const [fotoPrincipal, setFotoPrincipal] =
    useState("");

  useEffect(() => {
    async function carregarImovel() {
      const { data, error } = await supabase
        .from("imoveis")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        alert("Imóvel não encontrado");
        return;
      }

      setTitulo(data.titulo || "");
      setEndereco(data.endereco || "");
      setCidade(data.cidade || "");
      setBairro(data.bairro || "");
      setValor(String(data.valor || ""));
      setQuartos(String(data.quartos || ""));
      setBanheiros(String(data.banheiros || ""));
      setVagas(String(data.vagas || ""));
      setDescricao(data.descricao || "");
      setCaptacaoStatus(
        data.captacao_status || "disponivel"
      );

      setFotoPrincipal(
        data.foto_principal || ""
      );

      setLoading(false);
    }

    carregarImovel();
  }, [params.id]);

  async function uploadFoto(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    const nomeArquivo =
      `${Date.now()}-${file.name}`;

    const { error } = await supabase
      .storage
      .from("imoveis")
      .upload(nomeArquivo, file);

    if (error) {
      alert(error.message);
      setUploading(false);
      return;
    }

    const {
      data: { publicUrl },
    } = supabase
      .storage
      .from("imoveis")
      .getPublicUrl(nomeArquivo);

    setFotoPrincipal(publicUrl);

    setUploading(false);
  }

  async function salvarAlteracoes(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const { error } = await supabase
      .from("imoveis")
      .update({
        titulo,
        endereco,
        cidade,
        bairro,
        valor: Number(valor),
        quartos: Number(quartos),
        banheiros: Number(banheiros),
        vagas: Number(vagas),
        descricao,
        captacao_status: captacaoStatus,
        foto_principal: fotoPrincipal,
      })
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Imóvel atualizado com sucesso!");

    router.push("/imoveis");
  }

  async function excluirImovel() {
    const confirmar = confirm(
      "Deseja realmente excluir este imóvel?"
    );

    if (!confirmar) return;

    const { error } = await supabase
      .from("imoveis")
      .delete()
      .eq("id", params.id);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Imóvel excluído!");

    router.push("/imoveis");
  }

  if (loading) {
    return (
      <div className="text-white">
        Carregando...
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-5xl font-bold mb-8">
        Editar Imóvel
      </h1>

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-4xl">
        <form
          onSubmit={salvarAlteracoes}
          className="space-y-4"
        >
          <input
            value={titulo}
            onChange={(e) =>
              setTitulo(e.target.value)
            }
            placeholder="Título"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={endereco}
            onChange={(e) =>
              setEndereco(e.target.value)
            }
            placeholder="Endereço"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={cidade}
            onChange={(e) =>
              setCidade(e.target.value)
            }
            placeholder="Cidade"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={bairro}
            onChange={(e) =>
              setBairro(e.target.value)
            }
            placeholder="Bairro"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <input
            value={valor}
            onChange={(e) =>
              setValor(e.target.value)
            }
            placeholder="Valor"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <div className="grid grid-cols-3 gap-4">
            <input
              value={quartos}
              onChange={(e) =>
                setQuartos(e.target.value)
              }
              placeholder="Quartos"
              className="p-3 rounded-xl bg-black border border-zinc-700"
            />

            <input
              value={banheiros}
              onChange={(e) =>
                setBanheiros(e.target.value)
              }
              placeholder="Banheiros"
              className="p-3 rounded-xl bg-black border border-zinc-700"
            />

            <input
              value={vagas}
              onChange={(e) =>
                setVagas(e.target.value)
              }
              placeholder="Vagas"
              className="p-3 rounded-xl bg-black border border-zinc-700"
            />
          </div>

          <select
            value={captacaoStatus}
            onChange={(e) =>
              setCaptacaoStatus(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          >
            <option value="disponivel">
              Disponível
            </option>

            <option value="em_contato">
              Em Contato
            </option>

            <option value="interessado">
              Interessado
            </option>

            <option value="visita">
              Visita
            </option>

            <option value="proposta">
              Proposta
            </option>

            <option value="captado">
              Captado
            </option>
          </select>

          <textarea
            value={descricao}
            onChange={(e) =>
              setDescricao(e.target.value)
            }
            rows={5}
            placeholder="Descrição"
            className="w-full p-3 rounded-xl bg-black border border-zinc-700"
          />

          <div className="space-y-4">
            <label className="block text-zinc-400">
              Foto Principal
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={uploadFoto}
              className="w-full p-3 rounded-xl bg-black border border-zinc-700"
            />

            {uploading && (
              <p className="text-yellow-500">
                Enviando foto...
              </p>
            )}

            {fotoPrincipal && (
              <img
                src={fotoPrincipal}
                alt="Imóvel"
                className="max-w-md rounded-2xl border border-zinc-700"
              />
            )}
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-yellow-500 text-black px-6 py-3 rounded-xl font-semibold"
            >
              Salvar Alterações
            </button>

            <button
              type="button"
              onClick={excluirImovel}
              className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Excluir
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}