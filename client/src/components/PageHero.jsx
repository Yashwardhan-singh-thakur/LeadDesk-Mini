export function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden border-b border-neutral-200 bg-neutral-50 py-20 dark:border-white/10 dark:bg-neutral-950 sm:py-28">
      <div className="mesh-orb -top-40 left-1/2 h-96 w-[46rem] -translate-x-1/2 opacity-35" />
      <div className="site-container relative text-center">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mx-auto mt-5 max-w-4xl text-balance text-4xl font-semibold tracking-[-0.055em] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      </div>
    </section>
  );
}
