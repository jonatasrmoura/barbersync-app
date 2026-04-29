import { Star, Award } from "lucide-react";
import Image from "next/image";

const BARBEIROS = [
  {
    id: 1,
    nome: "Ricardo 'Fade' Silva",
    especialidade: "Especialista em Degradê e Barba",
    avaliacao: 5.0,
    url: "https://images.pexels.com/photos/1450114/pexels-photo-1450114.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    nome: "Vitor Navalha",
    especialidade: "Cortes Clássicos e Navalhados",
    avaliacao: 4.9,
    url: "https://images.pexels.com/photos/2061820/pexels-photo-2061820.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    nome: "André Estilo",
    especialidade: "Visagismo e Design de Barba",
    avaliacao: 4.9,
    url: "https://images.pexels.com/photos/1570807/pexels-photo-1570807.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

interface Props {
  onSelect: (id: number) => void;
}

export function BarberSelector({ onSelect }: Props) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {BARBEIROS.map((barbeiro) => (
        <button
          key={barbeiro.id}
          onClick={() => onSelect(barbeiro.id)}
          className="group relative flex flex-col items-center p-8 rounded-[32px] border border-zinc-800 bg-zinc-900/40 transition-all hover:border-brand-500/50 hover:bg-zinc-900/80 text-center"
        >
          {/* Container da Imagem com Efeito de Zoom e Grayscale */}
          <div className="relative w-24 h-24 rounded-2xl overflow-hidden mb-6 border-2 border-zinc-800  transition-colors shadow-2xl">
            <Image
              src={barbeiro.url}
              alt={barbeiro.nome}
              fill
              className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
              sizes="96px"
            />
          </div>

          <div className="flex items-center gap-1 text-brand-400 text-xs font-black mb-3 uppercase tracking-tighter">
            <Star className="w-3 h-3 fill-brand-400" />
            {barbeiro.avaliacao} — Review Ouro
          </div>

          <h3 className="text-xl font-bold text-zinc-100 mb-1 group-hover:text-brand-400 transition-colors">
            {barbeiro.nome}
          </h3>

          <p className="text-sm text-zinc-500 mb-8 leading-relaxed">
            {barbeiro.especialidade}
          </p>

          <div className="mt-auto flex items-center gap-2 py-2 px-4 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-brand-400 group-hover:border-brand-500/30 transition-all">
            <Award className="w-3 h-3" />
            Ver Agenda Livre
          </div>
        </button>
      ))}
    </div>
  );
}
