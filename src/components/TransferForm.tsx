import { useState } from "react";
import { toast } from "@/hooks/use-toast";

type TripType = "ida" | "ida-volta" | "hora";

export const TransferForm = () => {
  const [step, setStep] = useState(1);
  const [tripType, setTripType] = useState<TripType>("ida");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "▣ Operação registrada", description: "Equipe de logística entrará em contato." });
    setStep(1);
  };

  const labelClass = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block font-bold";

  return (
    <div className="forge-card p-8 md:p-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-2 h-2 bg-primary" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Cotação</span>
      </div>
      <h3 className="text-xl text-foreground uppercase tracking-tight font-bold mb-8">
        Solicitar Transfer
      </h3>

      <div className="flex gap-0 mb-8 border border-border">
        {([["ida", "Ida"], ["ida-volta", "Ida/Volta"], ["hora", "Por Hora"]] as const).map(
          ([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setTripType(val)}
              className={`flex-1 py-3 text-[10px] tracking-[0.15em] uppercase font-bold transition-all ${
                tripType === val
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          )
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>PAX</label>
                <input type="number" min={1} placeholder="Nº" required className="forge-input" />
              </div>
              <div>
                <label className={labelClass}>Data</label>
                <input type="date" required className="forge-input" />
              </div>
              <div>
                <label className={labelClass}>Hora</label>
                <input type="time" required className="forge-input" />
              </div>
            </div>

            {tripType === "hora" && (
              <div>
                <label className={labelClass}>Horas</label>
                <input type="number" min={1} placeholder="Qtd" required className="forge-input" />
              </div>
            )}

            <div>
              <label className={labelClass}>Embarque</label>
              <input placeholder="Endereço de origem" required className="forge-input" />
            </div>
            <div>
              <label className={labelClass}>Destino</label>
              <input placeholder="Endereço de destino" required className="forge-input" />
            </div>

            {tripType === "ida-volta" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className={labelClass}>Data Retorno</label><input type="date" className="forge-input" /></div>
                <div><label className={labelClass}>Hora Retorno</label><input type="time" className="forge-input" /></div>
              </div>
            )}

            <div>
              <label className={labelClass}>Blindagem</label>
              <select className="forge-input">
                <option value="">Sem blindagem</option>
                <option value="niii">Nível III-A</option>
                <option value="niv">Nível IV</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Obs</label>
              <textarea placeholder="Instruções especiais" rows={2} className="forge-input resize-none" />
            </div>

            <div className="pt-2">
              <button type="button" onClick={() => setStep(2)} className="forge-btn w-full">
                Próximo →
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Nome</label><input placeholder="Nome completo" required className="forge-input" /></div>
              <div><label className={labelClass}>E-mail</label><input type="email" placeholder="seu@email.com" required className="forge-input" /></div>
              <div><label className={labelClass}>WhatsApp</label><input placeholder="(00) 00000-0000" required className="forge-input" /></div>
              <div><label className={labelClass}>Empresa</label><input placeholder="Razão social" className="forge-input" /></div>
            </div>

            <div className="pt-2 flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="forge-btn-outline flex-1">← Voltar</button>
              <button type="submit" className="forge-btn flex-1">Confirmar</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
