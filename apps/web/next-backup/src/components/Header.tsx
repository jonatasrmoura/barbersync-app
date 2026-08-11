import { Scissors } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500"
          aria-label="BarberSync Home"
        >
          <Scissors size={32} className="text-brand-400" />
          BARBERSYNC
        </Link>

        {/* Navegação Desktop */}
        <nav className="hidden md:block" aria-label="Menu Principal">
          <ul className="flex gap-8">
            {["Unidades", "Serviços", "Sobre Nós", "Contato"].map((item) => (
              <li key={item}>
                <Link
                  href={`/#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-sm font-bold text-zinc-400 hover:text-white transition-colors tracking-wide uppercase"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Botão de Agendamento Rápido */}
        <Link
          href="/agendar"
          className="hidden sm:inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 via-brand-500 to-brand-600 px-6 transition-all text-xs font-black text-zinc-950 hover:opacity-85  active:scale-95"
        >
          AGENDAR AGORA
        </Link>

        {/* Menu Mobile Simples (Ícone/Placeholder se quiser implementar o Drawer depois) */}
        <div className="md:hidden text-zinc-400">
          {/* Aqui você pode colocar um ícone de menu futuramente */}
        </div>
      </div>
    </header>
  );
}
