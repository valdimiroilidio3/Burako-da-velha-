/** Estado de carregamento com a linguagem visual da marca. */
export default function Loading() {
  return (
    <div
      className="grid min-h-[70svh] place-items-center bg-charcoal-950 pt-24"
      role="status"
      aria-live="polite"
    >
      <span className="grain-overlay" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <span className="relative grid h-16 w-16 place-items-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-spin rounded-full border-2 border-warmwhite/10 border-t-ember"
            style={{ animationDuration: "1.1s" }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/logo-mark.svg"
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-[30px] opacity-80"
          />
        </span>
        <div>
          <p className="eyebrow text-[0.58rem]">A carregar</p>
          <p className="display-serif mt-2 text-2xl text-warmwhite/85">
            Burako da Velha
          </p>
        </div>
        <span className="sr-only">A carregar conteúdo…</span>
      </div>
    </div>
  );
}
