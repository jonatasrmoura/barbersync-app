import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-[90vh] w-full overflow-hidden flex items-center">
      {/* Imagem de Fundo com Overlay de Luxo */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.pexels.com/photos/1813272/pexels-photo-1813272.jpeg"
          alt="Ambiente BarberSync"
          fill
          sizes="100vw"
          className="object-cover opacity-40 grayscale"
          priority
        />
        {/* Máscara de gradiente para garantir leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <span className="inline-block text-brand-500 font-black tracking-[0.3em] text-xs mb-4 animate-in fade-in slide-in-from-left-4 duration-1000">
            EST. 2026 — VERTEX SOFTWARE
          </span>
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
            NÃO É APENAS <br />
            UM CORTE, É <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-brand-500 to-brand-900">
              ENGENHARIA.
            </span>
          </h1>

          <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
            <button className="h-16 px-10 bg-brand-500 text-zinc-950 font-black rounded-full hover:bg-white transition-all hover:scale-105 active:scale-95">
              AGENDAR AGORA
            </button>
            <p className="text-zinc-400 max-w-xs text-sm leading-relaxed border-l border-zinc-800 pl-6">
              Sincronizamos técnica avançada e estética moderna para o homem que
              exige o máximo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
