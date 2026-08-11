import { Award } from "lucide-react";

export function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-zinc-950 text-zinc-100">
      <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6">
        <Award className="w-8 h-8 text-amber-500" />
      </div>
      <h1 className="text-4xl font-black mb-2 tracking-tight">BarberSync</h1>
      <p className="text-zinc-400 max-w-sm">
        Sua plataforma de agendamento online de alta performance. Fundação do
        Monorepo concluída.
      </p>
    </div>
  );
}
