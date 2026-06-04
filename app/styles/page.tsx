"use client";

import { PageContainer } from "@/app/components/PageContainer";
import { useLoadingStore } from "@/app/stores/loading";

export default function StylesPage() {
  const loading = useLoadingStore();

  return (
    <PageContainer>
      <div className="mx-auto w-full max-w-4xl space-y-12 px-6 py-12">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Styles & Components
        </h1>

        {/* Typography */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Tipografia
          </h2>
          <div className="space-y-2 rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
            <p className="font-heading text-2xl font-bold">Poppins Bold</p>
            <p className="font-heading text-xl font-semibold">Poppins Semibold</p>
            <p className="font-heading text-lg font-medium">Poppins Medium</p>
            <p className="text-base">Inter Regular (corpo de texto)</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Inter Small</p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">Inter Extra Small</p>
          </div>
        </section>

        {/* Colors */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Cores
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "zinc-900", bg: "bg-zinc-900", text: "text-white" },
              { label: "zinc-700", bg: "bg-zinc-700", text: "text-white" },
              { label: "zinc-500", bg: "bg-zinc-500", text: "text-white" },
              { label: "zinc-300", bg: "bg-zinc-300", text: "text-zinc-900" },
              { label: "zinc-100", bg: "bg-zinc-100", text: "text-zinc-900" },
              { label: "blue-600", bg: "bg-blue-600", text: "text-white" },
              { label: "green-600", bg: "bg-green-600", text: "text-white" },
              { label: "red-600", bg: "bg-red-600", text: "text-white" },
            ].map((c) => (
              <div
                key={c.label}
                className={`${c.bg} ${c.text} flex h-20 items-end rounded-lg p-3 text-sm font-medium`}
              >
                {c.label}
              </div>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Botoes
          </h2>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300">
              Primario
            </button>
            <button className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800">
              Secundario
            </button>
            <button className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100">
              Ghost
            </button>
            <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700">
              Destrutivo
            </button>
          </div>
        </section>

        {/* Loading Modal demos */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Loading Modal
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() =>
                loading.open({
                  texts: ["Carregando..."],
                  showCancel: true,
                  onCancel: () => console.log("cancelado"),
                })
              }
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Loading simples
            </button>

            <button
              onClick={() =>
                loading.open({
                  texts: [
                    "Conectando ao servidor...",
                    "Processando dados...",
                    "Quase la...",
                    "Finalizando...",
                  ],
                  showCancel: true,
                  onCancel: () => console.log("cancelado"),
                })
              }
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Loading com textos rotativos
            </button>

            <button
              onClick={() =>
                loading.open({
                  showText: false,
                })
              }
              className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Loading sem texto
            </button>

            <button
              onClick={() => loading.close()}
              className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
            >
              Fechar loading
            </button>
          </div>
        </section>

        {/* Spacing / Cards */}
        <section className="space-y-4">
          <h2 className="font-heading text-xl font-semibold text-zinc-800 dark:text-zinc-200">
            Cards
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 p-6 transition-shadow hover:shadow-lg dark:border-zinc-800">
              <h3 className="font-heading text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Card simples
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Exemplo de card com borda e hover shadow.
              </p>
            </div>
            <div className="rounded-xl bg-zinc-100 p-6 dark:bg-zinc-900">
              <h3 className="font-heading text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                Card com fundo
              </h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                Exemplo de card com background.
              </p>
            </div>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
