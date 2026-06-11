import { ClientGreeting } from "./client-greeting";
import { HydrateClient, getQueryClient, trpc } from "@/trpc/server";

export default function Home() {
  const queryClient = getQueryClient();

  void queryClient.prefetchQuery(trpc.hello.queryOptions({ text: "world" }));

  return (
    <HydrateClient>
      <main className="flex min-h-[calc(100vh-0px)] flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
        <div className="w-full max-w-xl rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-zinc-500">
            tRPC App Router
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Server-prefetched query with client hydration
          </h1>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            The greeting below is fetched in the server component and consumed in a client component through the shared tRPC provider.
          </p>
          <div className="mt-8 rounded-2xl bg-zinc-100 px-5 py-4 text-lg font-medium text-zinc-950 dark:bg-zinc-900 dark:text-zinc-50">
            <ClientGreeting />
          </div>
        </div>
      </main>
    </HydrateClient>
  );
}
