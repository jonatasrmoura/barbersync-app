"use client";

import { useState, useMemo } from "react";
import {
  ChevronRight,
  Calendar as CalendarIcon,
  CheckCircle2,
} from "lucide-react";

interface Props {
  onConfirm: (date: string, time: string) => void;
}

export function CalendarStep({ onConfirm }: Props) {
  const [selectedDate, setSelectedDate] = useState(0);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Gerar os próximos 14 dias de forma dinâmica
  const days = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i);
      return {
        fullDate: date.toISOString().split("T")[0],
        dayName:
          i === 0
            ? "Hoje"
            : date
                .toLocaleDateString("pt-BR", { weekday: "short" })
                .replace(".", ""),
        dayNumber: date.getDate(),
        month: date
          .toLocaleDateString("pt-BR", { month: "short" })
          .replace(".", ""),
      };
    });
  }, []);

  const timeSlots = {
    manha: ["09:00", "09:30", "10:00", "10:30", "11:00"],
    tarde: ["13:00", "13:30", "14:00", "14:30", "15:00", "16:00", "17:30"],
    noite: ["18:00", "18:30", "19:00", "20:00"],
  };

  return (
    <div className="flex flex-col animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Seletor de Data Horizontal (Scroll Snap para Mobile) */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4 text-zinc-400">
          <CalendarIcon className="w-4 h-4 text-brand-500" />
          <span className="text-sm font-medium uppercase tracking-widest">
            Selecione o Dia
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {days.map((day, i) => (
            <button
              key={day.fullDate}
              onClick={() => setSelectedDate(i)}
              className={`flex-shrink-0 w-20 h-24 rounded-2xl border flex flex-col items-center justify-center transition-all snap-start ${
                selectedDate === i
                  ? "border-brand-500 bg-brand-500/10"
                  : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700"
              }`}
            >
              <span
                className={`text-[10px] uppercase font-bold mb-1 ${selectedDate === i ? "text-brand-500" : "text-zinc-500"}`}
              >
                {day.dayName}
              </span>
              <span className="text-2xl font-black">{day.dayNumber}</span>
              <span className="text-[10px] uppercase text-zinc-500">
                {day.month}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Grade de Horários por Período */}
      <div className="space-y-8">
        {Object.entries(timeSlots).map(([periodo, slots]) => (
          <div key={periodo}>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 mb-4 flex items-center gap-2">
              <div className="h-[1px] w-4 bg-zinc-800" />
              {periodo}
            </h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {slots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 rounded-xl border text-sm font-bold transition-all ${
                    selectedTime === time
                      ? "border-brand-500 bg-brand-500 text-zinc-950"
                      : "border-zinc-800 bg-zinc-900/20 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Botão de Finalização Fixo/Floating no Mobile */}
      <div className="mt-12">
        <button
          disabled={!selectedTime}
          onClick={() => onConfirm(days[selectedDate].fullDate, selectedTime!)}
          className="w-full h-16 rounded-2xl bg-brand-500 text-zinc-950 font-black text-lg flex items-center justify-center gap-3 transition-all hover:bg-brand-600 disabled:opacity-20 disabled:grayscale"
        >
          {selectedTime ? (
            <>
              RESERVAR PARA {selectedTime}
              <ChevronRight className="w-5 h-5" />
            </>
          ) : (
            "SELECIONE UM HORÁRIO"
          )}
        </button>
      </div>
    </div>
  );
}
