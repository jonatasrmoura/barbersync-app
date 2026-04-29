"use client";

import { MapPin, Clock, Star } from "lucide-react"; // Importe ícones se usar lucide-react ou use SVGs simples
import { useRouter } from "next/navigation";

const UNIDADES = [
  {
    id: 1,
    nome: "BarberSync - Matriz Centro",
    endereco: "Av. Paulista, 1000 - São Paulo, SP",
    distancia: "1.2 km",
    avaliacao: 4.9,
    status: "Aberto",
  },
  {
    id: 2,
    nome: "BarberSync - Vila Mariana",
    endereco: "Rua Domingos de Morais, 500 - São Paulo, SP",
    distancia: "3.5 km",
    avaliacao: 4.8,
    status: "Aberto",
  },
  {
    id: 3,
    nome: "BarberSync - São José",
    endereco: "Av. Adhemar de Barros, 200 - SJC, SP",
    distancia: "5.0 km",
    avaliacao: 5.0,
    status: "Fechado",
  },
];

export function UnitsSection() {
  const router = useRouter();

  function handleNatigationToUnityBarber(unity: string) {
    router.push(`/agendar?${unity}`);
  }

  return (
    <section id="unidades" className="py-20 px-4 bg-zinc-950">
      <div className="container mx-auto">
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Nossas <span className="text-brand-500">Unidades</span>
          </h2>
          <p className="mt-4 text-zinc-400">
            Selecione a unidade mais próxima de você para ver os horários
            disponíveis.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {UNIDADES.map((unidade) => (
            <article
              key={unidade.id}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all hover:border-brand-500/50 hover:bg-zinc-900/60"
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                    unidade.status === "Aberto"
                      ? "bg-green-500/10 text-green-500"
                      : "bg-red-500/10 text-red-500"
                  }`}
                >
                  {unidade.status}
                </div>
                <div className="flex items-center gap-1 text-sm font-medium text-brand-500">
                  <Star className="w-4 h-4 fill-brand-500" />
                  {unidade.avaliacao}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2 group-hover:text-brand-500 transition-colors">
                {unidade.nome}
              </h3>

              <div className="space-y-3 text-sm text-zinc-400 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-500" />
                  <span>{unidade.endereco}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-500" />
                  <span>{unidade.distancia} de você</span>
                </div>
              </div>

              <button
                className="w-full py-3 rounded-xl bg-zinc-100 text-zinc-950 font-bold transition-all hover:bg-brand-500 active:scale-[0.98]"
                aria-label={`Selecionar unidade ${unidade.nome}`}
                onClick={() => handleNatigationToUnityBarber(unidade.nome)}
              >
                SELECIONAR UNIDADE
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
