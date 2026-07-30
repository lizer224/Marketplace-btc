import { prisma } from "@/lib/prisma";

export default async function Home() {
  const services = await prisma.service.findMany({
    include: { provider: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-16 dark:bg-black">
      <main className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
          Prestataires disponibles
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Cette liste vient directement de la base de données via Prisma —
          la preuve que la connexion fonctionne.
        </p>

        <div className="mt-8 flex flex-col gap-4">
          {services.length === 0 ? (
            <p className="text-zinc-500">
              Aucun service pour le moment. Lancez{" "}
              <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
                npx prisma db seed
              </code>{" "}
              pour ajouter des exemples.
            </p>
          ) : (
            services.map((service) => (
              <div
                key={service.id}
                className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-black dark:text-zinc-50">
                    {service.metier}
                  </h2>
                  <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    {service.tarif} €
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {service.description}
                </p>
                <p className="mt-3 text-sm text-zinc-500">
                  Par {service.provider.name}
                </p>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
