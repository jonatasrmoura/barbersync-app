import Link from "next/link";

export function Footer() {
  // Ano dinâmico para evitar manutenção manual
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-2xl font-black tracking-tighter text-brand-primary"
            >
              BARBERSYNC
            </Link>
            <p className="mt-4 text-zinc-500 text-sm leading-relaxed">
              A plataforma de elite para gestão e agendamento de barbearias de
              alta performance. Sincronize seu estilo com a tecnologia.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-zinc-100 uppercase text-xs tracking-widest">
              Produto
            </h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li>
                <Link
                  href="#servicos"
                  className="hover:text-brand-primary transition-colors"
                >
                  Funcionalidades
                </Link>
              </li>
              <li>
                <Link
                  href="/agendar"
                  className="hover:text-brand-primary transition-colors"
                >
                  Agendamento
                </Link>
              </li>
              <li>
                <Link
                  href="#carreira"
                  className="hover:text-brand-primary transition-colors"
                >
                  Para Barbeiros
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-zinc-100 uppercase text-xs tracking-widest">
              Empresa
            </h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li>
                <Link
                  href="#unidades"
                  className="hover:text-brand-primary transition-colors"
                >
                  Unidades
                </Link>
              </li>
              <li>
                <Link
                  href="#serviços"
                  className="hover:text-brand-primary transition-colors"
                >
                  Serviços
                </Link>
              </li>
              <li>
                <Link
                  href="#sobre-nós"
                  className="hover:text-brand-primary transition-colors"
                >
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link
                  href="#contato"
                  className="hover:text-brand-primary transition-colors"
                >
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-zinc-100 uppercase text-xs tracking-widest">
              Legal
            </h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li>
                <Link
                  href="/privacidade"
                  className="hover:text-brand-primary transition-colors"
                >
                  Privacidade
                </Link>
              </li>
              <li>
                <Link
                  href="/termos"
                  className="hover:text-brand-primary transition-colors"
                >
                  Termos de uso
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha Inferior: Copyright e Link Vertex */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-600">
            © {currentYear} BarberSync. Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-700 font-bold uppercase tracking-[0.2em]">
              Developed by
            </span>
            <Link
              href="https://vertexsoftware.com.br"
              target="_blank"
              className="text-zinc-400 font-black hover:text-brand-primary transition-all tracking-tighter"
            >
              VERTEX SOFTWARE
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
