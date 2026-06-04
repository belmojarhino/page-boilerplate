import { PageContainer } from "@/app/components/PageContainer";

export default function Home() {
  return (
    <PageContainer>
      <div className="flex flex-1 items-center justify-center px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Boilerplate
          </h1>
          <p className="max-w-md text-zinc-600 dark:text-zinc-400">
            Edite <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm dark:bg-zinc-800">app/page.tsx</code> para comecar.
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
