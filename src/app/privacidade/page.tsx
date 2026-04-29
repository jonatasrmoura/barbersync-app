import { Header } from "@/components/Header";

export default function Privacidade() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-zinc-950 py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <span className="text-brand-400 font-black tracking-widest text-xs uppercase mb-4 block">
            Segurança de Dados
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-12 text-white tracking-tighter">
            Política de <span className="text-brand-500">Privacidade</span>
          </h1>

          <div className="prose prose-invert prose-zinc max-w-none space-y-8 text-zinc-400 leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                1. Coleta de Informações
              </h2>
              <p>
                A BarberSync, operada pela Vertex Software, coleta dados
                essenciais para o agendamento, como nome, telefone e e-mail.
                Estes dados são utilizados exclusivamente para garantir a
                sincronização do seu horário com a barbearia escolhida.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                2. Uso dos Dados
              </h2>
              <p>
                Seus dados não são vendidos a terceiros. Utilizamos suas
                informações para enviar confirmações de agendamento, lembretes
                via WhatsApp e melhorias na interface da plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                3. Segurança
              </h2>
              <p>
                Implementamos protocolos de criptografia de ponta a ponta para
                proteger suas informações. O acesso aos dados é restrito apenas
                a pessoal autorizado e necessário para a operação do serviço.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-4 italic">
                4. Seus Direitos
              </h2>
              <p>
                Você pode solicitar a exclusão definitiva dos seus dados de
                nossa base a qualquer momento através dos nossos canais de
                contato oficiais.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
