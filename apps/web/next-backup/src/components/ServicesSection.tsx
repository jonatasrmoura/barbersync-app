import { Scissors, Zap, User, Check } from "lucide-react";

const SERVICOS = [
  {
    id: 1,
    titulo: "Corte de Elite",
    descricao:
      "Corte clássico ou moderno com acabamento impecável na tesoura ou máquina.",
    preco: "R$ 65,00",
    duracao: "40 min",
    popular: false,
  },
  {
    id: 2,
    titulo: "Barba Premium",
    descricao:
      "Barba feita com toalha quente, óleos essenciais e alinhamento preciso.",
    preco: "R$ 45,00",
    duracao: "30 min",
    popular: false,
  },
  {
    id: 3,
    titulo: "Combo BarberSync",
    descricao:
      "A experiência completa: Cabelo + Barba + Sobrancelha de cortesia.",
    preco: "R$ 100,00",
    duracao: "70 min",
    popular: true,
  },
];

export function ServicesSection() {
  return (
    <section id="servicos" className="py-20 px-4 bg-zinc-900/20">
      <div className="container mx-auto">
        <div className="flex flex-col mb-12 text-center items-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Serviços de <span className="text-brand-500">Mestre</span>
          </h2>
          <p className="mt-4 max-w-2xl text-zinc-400">
            Escolha o tratamento ideal para o seu estilo. Cada serviço é
            executado com precisão cirúrgica por especialistas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICOS.map((servico) => (
            <div
              key={servico.id}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all hover:scale-[1.02] ${
                servico.popular
                  ? "border-brand-500 bg-zinc-900 shadow-[0_0_30px_-10px_rgba(245,158,11,0.3)]"
                  : "border-zinc-800 bg-zinc-950/50"
              }`}
            >
              {servico.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-zinc-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                  Mais Procurado
                </span>
              )}

              <div className="mb-6 flex items-center justify-between">
                <div className="rounded-lg bg-brand-500/10 p-3 text-brand-500">
                  {servico.titulo.includes("Corte") && (
                    <Scissors className="w-6 h-6" />
                  )}
                  {servico.titulo.includes("Barba") && (
                    <User className="w-6 h-6" />
                  )}
                  {servico.titulo.includes("Combo") && (
                    <Zap className="w-6 h-6" />
                  )}
                </div>
                <span className="text-2xl font-bold text-zinc-100">
                  {servico.preco}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-3">{servico.titulo}</h3>
              <p className="text-sm text-zinc-400 mb-6 flex-1 leading-relaxed">
                {servico.descricao}
              </p>

              <div className="flex items-center gap-2 mb-8 text-xs font-medium text-zinc-500 uppercase tracking-wider">
                <div className="h-1 w-1 rounded-full bg-brand-500" />
                Duração estimada:{" "}
                <span className="text-zinc-300">{servico.duracao}</span>
              </div>

              <button
                className={`w-full py-4 rounded-xl font-bold transition-all active:scale-[0.98] ${
                  servico.popular
                    ? "bg-brand-500 text-zinc-950 hover:bg-brand-600"
                    : "bg-zinc-800 text-zinc-100 hover:bg-zinc-700"
                }`}
              >
                ESCOLHER ESTE
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
