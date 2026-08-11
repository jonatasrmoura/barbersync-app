"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { BarberSelector } from "@/components/BarberSelector";
import { CalendarStep } from "@/components/CalendarStep"; // Importação nova
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function AgendarPage() {
  const [step, setStep] = useState(1);
  const [selectedBarber, setSelectedBarber] = useState<number | null>(null);
  const [appointment, setAppointment] = useState<{
    date: string;
    time: string;
  } | null>(null);

  const handleBarberSelect = (id: number) => {
    setSelectedBarber(id);
    setStep(2);
  };

  const handleConfirm = (date: string, time: string) => {
    setAppointment({ date, time });
    setStep(3); // Passo de Sucesso
  };

  return (
    <>
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {step < 3 && (
            <div className="mb-12 flex items-center justify-center gap-4">
              <div
                className={`h-2 w-12 rounded-full transition-colors ${step >= 1 ? "bg-brand-500" : "bg-zinc-800"}`}
              />
              <div
                className={`h-2 w-12 rounded-full transition-colors ${step >= 2 ? "bg-brand-500" : "bg-zinc-800"}`}
              />
              <div
                className={`h-2 w-12 rounded-full transition-colors ${step >= 3 ? "bg-brand-500" : "bg-zinc-800"}`}
              />
            </div>
          )}

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-3xl font-bold mb-2 text-center">
                Escolha seu <span className="text-brand-500">Barbeiro</span>
              </h2>
              <p className="text-zinc-400 text-center mb-10 italic">
                Passo 1 de 2
              </p>
              <BarberSelector onSelect={handleBarberSelect} />
            </div>
          )}

          {step === 2 && <CalendarStep onConfirm={handleConfirm} />}

          {step === 3 && (
            <div className="flex flex-col items-center justify-center text-center py-12 animate-in zoom-in duration-500">
              <div className="w-24 h-24 bg-brand-500/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-12 h-12 text-brand-500" />
              </div>
              <h2 className="text-4xl font-black mb-4">Sincronizado!</h2>
              <p className="text-zinc-400 max-w-sm mb-10">
                Seu agendamento para o dia{" "}
                <span className="text-zinc-100 font-bold">
                  {appointment?.date}
                </span>{" "}
                às{" "}
                <span className="text-zinc-100 font-bold">
                  {appointment?.time}
                </span>{" "}
                foi realizado com sucesso.
              </p>
              <Link
                href="/"
                className="px-8 py-4 bg-zinc-100 text-zinc-950 font-bold rounded-xl hover:bg-brand-500 transition-colors"
                aria-label="BarberSync Home"
              >
                VOLTAR PARA INÍCIO
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
