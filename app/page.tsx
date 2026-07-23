export default function Home() {
  return (
    <main className="min-h-screen px-6 py-20 md:px-12 lg:px-20">
      <section className="mx-auto max-w-6xl">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-400">
          Full-stack developer · Sri Lanka · Available globally
        </p>

        <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
          I build web apps, mobile apps and AI solutions that work.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          End-to-end development for startups and modern businesses.
          From idea and UI design to development, deployment and support.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#work"
            className="rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:opacity-80"
          >
            View my work
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-zinc-700 px-6 py-3 font-medium transition hover:bg-zinc-900"
          >
            Start a project
          </a>
        </div>
      </section>
    </main>
  );
}