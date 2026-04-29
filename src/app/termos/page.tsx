import { Header } from "@/components/Header";

export default function Termos() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-zinc-950 py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <span className="text-brand-400 font-black tracking-widest text-xs uppercase mb-4 block">
            Regras da Plataforma
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-12 text-white tracking-tighter">
            Termos de <span className="text-brand-500">Uso</span>
          </h1>

          <div className="prose prose-invert prose-zinc max-w-none space-y-8 text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                1. Aceitação dos Termos
              </h2>
              <p>
                Ao utilizar a BarberSync, você concorda em fornecer informações
                verídicas e atualizadas para o sistema de agendamento de
                barbearias.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                2. Cancelamentos e Faltas
              </h2>
              <p>
                Cada unidade da rede BarberSync possui sua própria política de
                cancelamento. O não comparecimento sem aviso prévio pode
                resultar na restrição de futuros agendamentos automáticos
                através da plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                3. Propriedade Intelectual
              </h2>
              <p>
                Todo o design, código e interface da BarberSync são propriedade
                intelectual da Vertex Software. A reprodução total ou parcial
                sem autorização é estritamente proibida.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                4. Limitação de Responsabilidade
              </h2>
              <p>
                A BarberSync atua como a interface de agendamento. A prestação
                do serviço final (corte, barba, etc.) é de responsabilidade
                exclusiva da unidade e do barbeiro selecionado.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
