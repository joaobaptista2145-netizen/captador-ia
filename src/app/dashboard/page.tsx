import { supabase } from "@/lib/supabase";

export default async function DashboardPage() {
  const [
    proprietariosResult,
    imoveisResult,
    leadsResult,
    captadosResult,
    disponiveisResult,
    emContatoResult,
    interessadosResult,
    visitasResult,
    propostasResult,
    ultimosImoveisResult,
    ultimosProprietariosResult,
    ultimosLeadsResult,
  ] = await Promise.all([
    supabase
      .from("proprietarios")
      .select("*", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("leads")
      .select("*", {
        count: "exact",
        head: true,
      }),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("captacao_status", "captado"),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("captacao_status", "disponivel"),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("captacao_status", "em_contato"),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("captacao_status", "interessado"),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("captacao_status", "visita"),

    supabase
      .from("imoveis")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("captacao_status", "proposta"),

    supabase
      .from("imoveis")
      .select("*")
      .order("created_at", {
        ascending: false,
      })
      .limit(5),

    supabase
      .from("proprietarios")
      .select("*")
      .order("created_at", {
        ascending: false,
      })
      .limit(5),

    supabase
      .from("leads")
      .select("*")
      .order("created_at", {
        ascending: false,
      })
      .limit(5),
  ]);

  const totalProprietarios =
    proprietariosResult.count || 0;

  const totalImoveis =
    imoveisResult.count || 0;

  const totalLeads =
    leadsResult.count || 0;

  const totalCaptados =
    captadosResult.count || 0;

  const disponiveis =
    disponiveisResult.count || 0;

  const emContato =
    emContatoResult.count || 0;

  const interessados =
    interessadosResult.count || 0;

  const visitas =
    visitasResult.count || 0;

  const propostas =
    propostasResult.count || 0;

  const ultimosImoveis =
    ultimosImoveisResult.data || [];

  const ultimosProprietarios =
    ultimosProprietariosResult.data || [];

  const ultimosLeads =
    ultimosLeadsResult.data || [];

  return (
    <main className="min-h-screen bg-black">
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          Painel de Controle
        </h1>

        <p className="text-zinc-400 mt-2">
          Visão geral da operação imobiliária em tempo real
        </p>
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
            hover:border-yellow-500
            transition-all
          "
        >
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Proprietários
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            {totalProprietarios}
          </h2>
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
            hover:border-yellow-500
            transition-all
          "
        >
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Imóveis
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            {totalImoveis}
          </h2>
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
            hover:border-yellow-500
            transition-all
          "
        >
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Leads
          </p>

          <h2 className="text-5xl font-bold text-white mt-4">
            {totalLeads}
          </h2>
        </div>

        <div
          className="
            bg-gradient-to-br
            from-zinc-900
            to-black
            border
            border-yellow-500/40
            rounded-3xl
            p-6
            shadow-[0_0_25px_rgba(234,179,8,0.08)]
          "
        >
          <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
            Captados
          </p>

          <h2 className="text-5xl font-bold text-yellow-500 mt-4">
            {totalCaptados}
          </h2>
        </div>
      </div>

      <div
        className="
          bg-zinc-950
          border
          border-zinc-800
          rounded-3xl
          p-6
          mb-8
        "
      >
        <h2 className="text-2xl font-semibold text-white mb-6">
          Pipeline de Captação
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          <div className="bg-black rounded-2xl p-4 border border-zinc-800">
            <p className="text-zinc-500 text-sm">
              Disponíveis
            </p>

            <p className="text-3xl font-bold text-white mt-2">
              {disponiveis}
            </p>
          </div>

          <div className="bg-black rounded-2xl p-4 border border-zinc-800">
            <p className="text-zinc-500 text-sm">
              Em Contato
            </p>

            <p className="text-3xl font-bold text-white mt-2">
              {emContato}
            </p>
          </div>

          <div className="bg-black rounded-2xl p-4 border border-zinc-800">
            <p className="text-zinc-500 text-sm">
              Interessados
            </p>

            <p className="text-3xl font-bold text-white mt-2">
              {interessados}
            </p>
          </div>

          <div className="bg-black rounded-2xl p-4 border border-zinc-800">
            <p className="text-zinc-500 text-sm">
              Visitas
            </p>

            <p className="text-3xl font-bold text-white mt-2">
              {visitas}
            </p>
          </div>

          <div className="bg-black rounded-2xl p-4 border border-zinc-800">
            <p className="text-zinc-500 text-sm">
              Propostas
            </p>

            <p className="text-3xl font-bold text-white mt-2">
              {propostas}
            </p>
          </div>

          <div className="bg-black rounded-2xl p-4 border border-yellow-500/30">
            <p className="text-zinc-500 text-sm">
              Captados
            </p>

            <p className="text-3xl font-bold text-yellow-500 mt-2">
              {totalCaptados}
            </p>
          </div>
        </div>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">
            Últimos Imóveis
          </h2>

          <div className="space-y-4">
            {ultimosImoveis.map((item: any) => (
              <div
                key={item.id}
                className="border-b border-zinc-800 pb-3"
              >
                <p className="text-white font-medium">
                  {item.titulo}
                </p>

                <p className="text-zinc-500 text-sm">
                  {item.cidade}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">
            Últimos Proprietários
          </h2>

          <div className="space-y-4">
            {ultimosProprietarios.map((item: any) => (
              <div
                key={item.id}
                className="border-b border-zinc-800 pb-3"
              >
                <p className="text-white font-medium">
                  {item.proprietario}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">
            Últimos Leads
          </h2>

          <div className="space-y-4">
            {ultimosLeads.map((item: any) => (
              <div
                key={item.id}
                className="border-b border-zinc-800 pb-3"
              >
                <p className="text-white font-medium">
                  {item.nome}
                </p>

                <p className="text-zinc-500 text-sm">
                  {item.telefone}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}