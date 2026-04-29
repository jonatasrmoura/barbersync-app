import { Star } from "lucide-react";
import Image from "next/image";

type Customers = Array<{
  name: string;
  url: string;
  message: string;
  address: string;
}>;

const customers: Customers = [
  {
    name: "Carlos Rodrigues",
    url: "https://images.pexels.com/photos/27467943/pexels-photo-27467943.jpeg",
    address: "Kings Barber, SP",
    message:
      "O BarberSync mudou meu jogo. O controle financeiro e a agenda automática eliminaram as faltas e me deram visão total do negócio.",
  },
  {
    name: "Ricardo Nunes",
    url: "https://images.pexels.com/photos/18189288/pexels-photo-18189288.jpeg",
    address: "Old School, RJ",
    message:
      "A facilidade de agendamento online elevou o nível do meu atendimento. Meus clientes elogiam a praticidade e eu finalmente parei de perder tempo no WhatsApp para marcar horários.",
  },
  {
    name: "José Oliveira",
    url: "https://images.pexels.com/photos/7460149/pexels-photo-7460149.jpeg",
    address: "Modern Cut, MG",
    message:
      "Os relatórios de performance são um diferencial absurdo. Agora tomo decisões baseadas em dados reais, o que me permitiu otimizar meus horários e aumentar meu faturamento em tempo recorde.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Luz difusa de fundo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] -z-10" />

      <div className="container mx-auto px-4">
        <h2 className="text-center text-4xl md:text-6xl font-black mb-16">
          Resultados{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600">
            reais
          </span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {customers.map((customer) => (
            <div
              key={customer.name}
              className="p-8 rounded-3xl bg-zinc-900/40 border border-zinc-800 backdrop-blur-xl hover:border-brand-500/50 transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <Image
                  src={customer.url}
                  alt={customer.name}
                  height={12}
                  width={12}
                  className="w-12 h-12 rounded-full bg-zinc-800 border border-zinc-700"
                />
                <div>
                  <p className="font-bold">{customer.name}</p>
                  <p className="text-xs text-zinc-500">{customer.address}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-500 text-yellow-500"
                  />
                ))}
              </div>
              <p className="text-zinc-300 italic mb-8 leading-relaxed text-lg">
                &quot;{customer.message}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
