export function CTA() {
  return (
    <section id="carreira" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="relative rounded-[40px] overflow-hidden bg-zinc-900 p-12 md:p-24 text-center border border-zinc-800">
          {/* Overlay de Gradiente igual da foto */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-zinc-950 to-zinc-950 -z-10" />

          <h2 className="text-4xl md:text-7xl font-black mb-8 leading-tight">
            Carreira{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600">
              Barber Sync
            </span>
          </h2>

          <h2 className="text-4xl md:text-7xl font-black mb-8 leading-tight">
            Pronto para aumentar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600">
              40% sua receita?
            </span>
          </h2>

          <p className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto">
            Junte-se a mais de 500 barbeiros que já estão na lista. Teste grátis
            por 15 dias.
          </p>

          <button className="h-16 px-12 rounded-full transition-all bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-zinc-900 font-bold">
            Começar Teste Grátis →
          </button>

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-xs font-bold text-zinc-500 uppercase tracking-widest">
            <span>✓ 15 dias grátis</span>
            <span>✓ Sem cartão</span>
            <span>✓ Cancele quando quiser</span>
          </div>
        </div>
      </div>
    </section>
  );
}
