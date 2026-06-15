"use client";

import "./globals.css";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

type ResultadoBusca = {
  id: string;
  tipo: "imovel" | "proprietario" | "lead" | "captacao";
  titulo: string;
  subtitulo: string;
  href: string;
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(true);
  const [pesquisa, setPesquisa] = useState("");
  const [resultados, setResultados] = useState<ResultadoBusca[]>([]);
  const [buscando, setBuscando] = useState(false);
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    function handleClickFora(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setMostrarResultados(false);
      }
    }
    document.addEventListener("mousedown", handleClickFora);
    return () => document.removeEventListener("mousedown", handleClickFora);
  }, []);

  // Debounce + busca no Supabase
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!pesquisa.trim()) {
      setResultados([]);
      setMostrarResultados(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setBuscando(true);
      const termo = `%${pesquisa.trim()}%`;

      const [imoveis, proprietarios, leads, captacoes] = await Promise.all([
        supabase
          .from("imoveis")
          .select("id, titulo, bairro, cidade")
          .or(`titulo.ilike.${termo},bairro.ilike.${termo},cidade.ilike.${termo}`)
          .limit(4),
        supabase
          .from("proprietarios")
          .select("id, nome, telefone")
          .ilike("nome", termo)
          .limit(4),
        supabase
          .from("leads")
          .select("id, nome, interesse")
          .or(`nome.ilike.${termo},interesse.ilike.${termo}`)
          .limit(3),
        supabase
          .from("captacoes")
          .select("id, endereco, status")
          .ilike("endereco", termo)
          .limit(3),
      ]);

      const lista: ResultadoBusca[] = [
        ...(imoveis.data ?? []).map((i) => ({
          id: `imovel-${i.id}`,
          tipo: "imovel" as const,
          titulo: i.titulo ?? "Imóvel sem título",
          subtitulo: [i.bairro, i.cidade].filter(Boolean).join(", "),
          href: `/imoveis/${i.id}`,
        })),
        ...(proprietarios.data ?? []).map((p) => ({
          id: `prop-${p.id}`,
          tipo: "proprietario" as const,
          titulo: p.nome ?? "Proprietário",
          subtitulo: p.telefone ?? "",
          href: `/proprietarios/${p.id}`,
        })),
        ...(leads.data ?? []).map((l) => ({
          id: `lead-${l.id}`,
          tipo: "lead" as const,
          titulo: l.nome ?? "Lead",
          subtitulo: l.interesse ?? "",
          href: `/leads/${l.id}`,
        })),
        ...(captacoes.data ?? []).map((c) => ({
          id: `cap-${c.id}`,
          tipo: "captacao" as const,
          titulo: c.endereco ?? "Captação",
          subtitulo: c.status ?? "",
          href: `/captacoes/${c.id}`,
        })),
      ];

      setResultados(lista);
      setMostrarResultados(true);
      setBuscando(false);
    }, 350);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [pesquisa]);

  const iconesTipo: Record<ResultadoBusca["tipo"], string> = {
    imovel:       "",
    proprietario: "",
    lead:         "",
    captacao:     "",
  };

  useEffect(() => {
    document.title = "ImobOS";
  }, []);

  const menus = useMemo(
    () => [
      { nome: "Dashboard",      href: "/dashboard"     },
      { nome: "Proprietários",  href: "/proprietarios" },
      { nome: "Imóveis",        href: "/imoveis"       },
      { nome: "Captações",      href: "/captacoes"     },
      { nome: "Leads",          href: "/leads"         },
      { nome: "Calendário",     href: "/calendario"    },
      { nome: "Configurações",  href: "/configuracoes" },
    ],
    []
  );

  return (
    <html lang="pt-BR">
      <body className="bg-black text-white">

        {/* ── Header ───────────────────────────────────────────── */}
        <header
          className="
            h-24 bg-[#050505]
            border-b border-zinc-800
            flex items-center justify-center
            relative
            shadow-[0_0_50px_rgba(234,179,8,0.05)]
          "
        >
          {/* Top gradient line */}
          <div
            className="
              absolute top-0 left-0
              w-full h-[1px]
              bg-gradient-to-r from-transparent via-yellow-500 to-transparent
            "
          />

          {/* Hamburger */}
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            className={`
              absolute left-6
              text-4xl transition-all duration-300
              hover:text-yellow-500
              ${menuAberto ? "text-white" : "text-yellow-500"}
            `}
          >
            ☰
          </button>

          {/* Search bar */}
          <div className="absolute left-24 flex items-center" ref={searchRef}>
            <div className="relative">
              <div
                className="
                  flex items-center
                  h-12 w-[380px]
                  rounded-2xl
                  bg-zinc-950 border border-zinc-800
                  px-4
                  focus-within:border-zinc-600
                  transition-colors
                "
              >
                {buscando ? (
                  <svg
                    width="18" height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-yellow-500 shrink-0 animate-spin"
                  >
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="31.4" strokeDashoffset="10" />
                  </svg>
                ) : (
                  <svg
                    width="18" height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-zinc-500 shrink-0"
                  >
                    <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}

                <input
                  value={pesquisa}
                  onChange={(e) => setPesquisa(e.target.value)}
                  onFocus={() => resultados.length > 0 && setMostrarResultados(true)}
                  placeholder="Pesquisar imóveis, bairros, proprietários..."
                  className="
                    ml-3 flex-1
                    bg-transparent outline-none
                    text-white placeholder:text-zinc-500
                  "
                />

                {pesquisa && (
                  <button
                    onClick={() => { setPesquisa(""); setResultados([]); setMostrarResultados(false); }}
                    className="text-zinc-500 hover:text-white transition-colors ml-2"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Dropdown de resultados */}
              {mostrarResultados && (
                <div
                  className="
                    absolute top-14 left-0
                    w-[480px]
                    bg-zinc-950 border border-zinc-800
                    rounded-2xl
                    shadow-[0_8px_40px_rgba(0,0,0,0.6)]
                    overflow-hidden
                    z-50
                  "
                >
                  {resultados.length === 0 ? (
                    <div className="px-5 py-6 text-zinc-500 text-sm text-center">
                      Nenhum resultado encontrado para "{pesquisa}"
                    </div>
                  ) : (
                    <>
                      <div className="px-4 pt-3 pb-1 text-zinc-500 text-xs uppercase tracking-[2px]">
                        {resultados.length} resultado{resultados.length !== 1 ? "s" : ""}
                      </div>

                      <div className="max-h-[360px] overflow-y-auto">
                        {resultados.map((r) => (
                          <Link
                            key={r.id}
                            href={r.href}
                            onClick={() => { setMostrarResultados(false); setPesquisa(""); }}
                            className="
                              flex items-center gap-3
                              px-4 py-3
                              hover:bg-zinc-900
                              transition-colors
                              border-b border-zinc-800/50 last:border-0
                            "
                          >
                            <span className="text-xl w-8 text-center shrink-0">
                              {iconesTipo[r.tipo]}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">
                                {r.titulo}
                              </p>
                              {r.subtitulo && (
                                <p className="text-zinc-500 text-xs truncate mt-0.5">
                                  {r.subtitulo}
                                </p>
                              )}
                            </div>
                            <span
                              className="
                                shrink-0 text-xs px-2 py-0.5
                                rounded-full border border-zinc-700
                                text-zinc-400 capitalize
                              "
                            >
                              {r.tipo}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Logo */}
          <Link href="/">
            <img
              src="/logo.png"
              alt="ImobOS"
              style={{ height: "120px", width: "auto", display: "block", cursor: "pointer" }}
            />
          </Link>

          {/* User avatar */}
          <div className="absolute right-8 flex items-center gap-4">
            <div
              className="
                h-12 w-12 rounded-full
                border border-yellow-500
                flex items-center justify-center
                font-semibold text-yellow-500
              "
            >
              C
            </div>
          </div>
        </header>

        {/* ── Body ─────────────────────────────────────────────── */}
        <div className="flex">

          {/* Sidebar */}
          <aside
            className={`
              bg-[#070707]
              border-r border-zinc-800
              transition-all duration-300
              overflow-hidden
              ${menuAberto ? "w-72" : "w-0"}
            `}
            style={{ minHeight: "calc(100vh - 96px)" }}
          >
            <div className="p-6">
              {/* Nav links */}
              <nav className="flex flex-col gap-2">
                {menus.map((menu) => {
                  const ativo = pathname === menu.href;
                  return (
                    <Link
                      key={menu.href}
                      href={menu.href}
                      className={`
                        px-5 py-4
                        rounded-2xl
                        transition-all duration-300
                        border
                        ${
                          ativo
                            ? "bg-yellow-500/10 border-yellow-500 text-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.08)]"
                            : "border-transparent text-zinc-400 hover:bg-zinc-900 hover:text-white hover:border-zinc-800"
                        }
                      `}
                    >
                      {menu.nome}
                    </Link>
                  );
                })}
              </nav>

              {/* Search hint card */}
              <div
                className="
                  mt-8
                  bg-zinc-950 border border-zinc-800
                  rounded-3xl p-5
                "
              >
                <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
                  Pesquisa Global
                </p>
                <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                  Pesquise rapidamente por proprietários, imóveis, bairros,
                  cidades, leads e captações.
                </p>
              </div>

              {/* Status card */}
              <div
                className="
                  mt-6
                  bg-gradient-to-br from-zinc-950 to-black
                  border border-zinc-800
                  rounded-3xl p-5
                "
              >
                <p className="text-zinc-500 text-xs uppercase tracking-[3px]">
                  Status
                </p>

                <div className="mt-4 flex flex-col gap-3">
                  {[
                    { label: "Sistema",  dot: "bg-green-500"  },
                    { label: "Supabase", dot: "bg-green-500"  },
                    { label: "IA",       dot: "bg-yellow-500" },
                  ].map(({ label, dot }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-zinc-400">{label}</span>
                      <span className={`h-2 w-2 rounded-full ${dot}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main content — children now correctly inside <main> */}
          <main
            className="flex-1 overflow-y-auto overflow-x-hidden bg-black"
            style={{ height: "calc(100vh - 96px)" }}
          >
            <div className="p-8 lg:p-10 w-full max-w-full">
              {/* Page header */}
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-white">
                    Sistema ImobOS
                  </h1>
                  <p className="text-zinc-500 mt-1">
                    Plataforma de gestão imobiliária inteligente
                  </p>
                </div>

                <div className="hidden xl:flex items-center gap-3">
                  <div
                    className="
                      px-4 py-2 rounded-xl
                      border border-zinc-800 bg-zinc-950
                      text-zinc-400 text-sm
                    "
                  >
                    Ambiente Online
                  </div>
                  <div
                    className="
                      px-4 py-2 rounded-xl
                      border border-yellow-500/30 bg-yellow-500/10
                      text-yellow-500 text-sm
                    "
                  >
                    IA Ativa
                  </div>
                </div>
              </div>

              {/* Page body */}
              <div className="min-h-[calc(100vh-210px)]">
                {children}
              </div>
            </div>
          </main>
        </div>

        {/* ── Floating AI button ────────────────────────────────── */}
        <div className="fixed bottom-5 right-5 z-50">
          <button
            className="
              h-14 px-6 rounded-2xl
              bg-yellow-500 text-black font-semibold
              shadow-[0_0_25px_rgba(234,179,8,0.25)]
              hover:scale-105 transition-all
            "
          >
            Assistente IA
          </button>
        </div>

      </body>
    </html>
  );
}