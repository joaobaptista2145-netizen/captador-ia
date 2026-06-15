export default function ConfiguracoesPage() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white">
          Configurações
        </h1>

        <p className="text-zinc-400 mt-2 text-lg">
          Central de gerenciamento do ImobOS
        </p>
      </div>

      <div className="grid xl:grid-cols-3 gap-6">

        {/* COLUNA ESQUERDA */}
        <div className="xl:col-span-2 space-y-6">

          {/* EMPRESA */}
          <div
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-8
            "
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Dados da Imobiliária
            </h2>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="Nome da Imobiliária"
                className="
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                  focus:border-yellow-500
                  outline-none
                "
              />

              <input
                type="text"
                placeholder="Telefone"
                className="
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                  focus:border-yellow-500
                  outline-none
                "
              />

              <input
                type="email"
                placeholder="Email"
                className="
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                  focus:border-yellow-500
                  outline-none
                "
              />

              <input
                type="text"
                placeholder="Cidade"
                className="
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                  focus:border-yellow-500
                  outline-none
                "
              />

            </div>

            <button
              className="
                mt-6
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
              Salvar Alterações
            </button>
          </div>

          {/* IA */}
          <div
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-8
            "
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Inteligência Artificial
            </h2>

            <div className="space-y-5">

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    Assistente de Captação
                  </p>

                  <p className="text-zinc-500 text-sm">
                    IA para contato com proprietários
                  </p>
                </div>

                <input
                  type="checkbox"
                  className="w-6 h-6"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    IA de Qualificação
                  </p>

                  <p className="text-zinc-500 text-sm">
                    Classificação automática de leads
                  </p>
                </div>

                <input
                  type="checkbox"
                  className="w-6 h-6"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    Agendamento Inteligente
                  </p>

                  <p className="text-zinc-500 text-sm">
                    Organização automática de visitas
                  </p>
                </div>

                <input
                  type="checkbox"
                  className="w-6 h-6"
                />
              </div>

            </div>
          </div>

          {/* INTEGRAÇÕES */}
          <div
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-8
            "
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Integrações
            </h2>

            <div className="space-y-4">

              <input
                placeholder="API OpenAI"
                className="
                  w-full
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                "
              />

              <input
                placeholder="API Seekloc"
                className="
                  w-full
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                "
              />

              <input
                placeholder="API Governo"
                className="
                  w-full
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  p-4
                  text-white
                "
              />

            </div>
          </div>

        </div>

        {/* SIDEBAR */}
        <div className="space-y-6">

          <div
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-6
            "
          >
            <p className="text-zinc-500 uppercase text-sm tracking-widest">
              Plano
            </p>

            <h3 className="text-3xl font-bold text-yellow-500 mt-3">
              Enterprise
            </h3>

            <p className="text-zinc-400 mt-2">
              Licença principal do sistema
            </p>
          </div>

          <div
            className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-6
            "
          >
            <p className="text-zinc-500 uppercase text-sm tracking-widest">
              Segurança
            </p>

            <div className="space-y-3 mt-4">

              <button
                className="
                  w-full
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  py-3
                  hover:border-yellow-500
                  transition
                "
              >
                Alterar Senha
              </button>

              <button
                className="
                  w-full
                  bg-black
                  border
                  border-zinc-700
                  rounded-2xl
                  py-3
                  hover:border-yellow-500
                  transition
                "
              >
                Sessões Ativas
              </button>

            </div>
          </div>

          <div
            className="
              bg-gradient-to-br
              from-yellow-500/10
              to-transparent
              border
              border-yellow-500/30
              rounded-3xl
              p-6
            "
          >
            <p className="text-yellow-500 font-bold text-lg">
              Status do Sistema
            </p>

            <div className="mt-4 space-y-2 text-zinc-300">
              <p>Supabase conectado</p>
              <p>CRM operacional</p>
              <p>Pipeline ativo</p>
              <p>IA aguardando integração</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}