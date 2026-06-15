import { supabase } from "@/lib/supabase";

export default async function ProprietarioDetalhe({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } =
    await params;

  const {
    data: proprietario,
  } = await supabase
    .from(
      "proprietarios"
    )
    .select("*")
    .eq("id", id)
    .single();

  return (
    <main className="w-full">
      <h1 className="text-5xl font-bold text-white mb-10">
        Detalhes do Proprietário
      </h1>

      <div
        className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-10
          max-w-4xl
        "
      >
        <div className="space-y-8">
          <div>
            <p className="text-zinc-400 text-sm">
              Nome
            </p>

            <p className="text-white text-2xl font-semibold">
              {
                proprietario?.nome
              }
            </p>
          </div>

          <div>
            <p className="text-zinc-400 text-sm">
              CPF
            </p>

            <p className="text-white text-2xl font-semibold">
              {
                proprietario?.cpf
              }
            </p>
          </div>

          <div>
            <p className="text-zinc-400 text-sm">
              Telefone
            </p>

            <p className="text-white text-2xl font-semibold">
              {
                proprietario?.telefone
              }
            </p>
          </div>

          <div>
            <p className="text-zinc-400 text-sm">
              Status
            </p>

            <span
              className="
                inline-flex
                items-center
                bg-yellow-500
                text-black
                px-4
                py-2
                rounded-full
                font-bold
              "
            >
              {
                proprietario?.status
              }
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}