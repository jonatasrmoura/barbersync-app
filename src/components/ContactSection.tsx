import {
  Mail,
  MessageSquare,
  MessageCircle,
  ExternalLink,
  MapPin,
} from "lucide-react";

export function ContactSection() {
  return (
    <section id="contato" className="py-20 px-4 bg-zinc-950">
      <div className="container mx-auto max-w-5xl">
        <div className="grid gap-12 md:grid-cols-2 items-start">
          {/* Lado Esquerdo: Texto e E-mail */}
          <div className="flex flex-col">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Sincronize-se com <br />
              <span className="text-brand-500">nossa equipe.</span>
            </h2>
            <p className="text-zinc-400 mb-8 max-w-md">
              Dúvidas sobre parcerias, suporte com agendamentos ou feedback?
              Estamos prontos para te ouvir.
            </p>

            <address className="not-italic space-y-4">
              <a
                href="mailto:contato@barbersync.com.br"
                className="group flex items-center gap-4 text-zinc-300 hover:text-brand-500 transition-colors"
                aria-label="Enviar e-mail para BarberSync"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800 group-hover:border-brand-500/50">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">
                    E-mail
                  </p>
                  <p className="text-lg">contato@barbersync.com.br</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-zinc-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900 border border-zinc-800">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">
                    Sede Barder Sync
                  </p>
                  <p className="text-lg">São José dos Campos, SP</p>
                </div>
              </div>
            </address>
          </div>

          {/* Lado Direito: Redes Sociais (Cards) */}
          <div className="grid gap-4">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-600 mb-2">
              Redes Sociais
            </h3>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5512999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-green-500/50 transition-all"
            >
              <div className="flex items-center gap-4">
                <MessageCircle className="w-6 h-6 text-green-500" />
                <span className="font-bold text-lg">WhatsApp Comercial</span>
              </div>
              <ExternalLink className="w-5 h-5 text-zinc-700 group-hover:text-green-500 transition-colors" />
            </a>

            {/* Instagram CTA */}
            <a
              href="https://instagram.com/barbersync"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-pink-500/50 transition-all"
            >
              <div className="flex items-center gap-4">
                <MessageSquare className="w-6 h-6 text-pink-500" />
                <span className="font-bold text-lg">Instagram</span>
              </div>
              <ExternalLink className="w-5 h-5 text-zinc-700 group-hover:text-pink-500 transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
