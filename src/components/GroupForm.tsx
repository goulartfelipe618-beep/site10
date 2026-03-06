import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export const GroupForm = () => {
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "▣ Solicitação registrada", description: "Equipe de operações entrará em contato." });
    setStep(1);
  };

  const labelClass = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block font-bold";

  return (
    <div className="forge-card p-8 md:p-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-2 h-2 bg-primary" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Operação Grupo</span>
      </div>
      <h3 className="text-xl text-foreground uppercase tracking-tight font-bold mb-8">
        Solicitar Frota
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Veículo</label>
                <select className="forge-input">
                  <option value="">Selecione</option>
                  <option value="sedan">Sedan Blindado</option>
                  <option value="suv">SUV Tático</option>
                  <option value="van">Van Executiva</option>
                  <option value="onibus">Ônibus Blindado</option>
                </select>
              </div>
              <div><label className={labelClass}>PAX</label><input type="number" min={1} placeholder="Nº" required className="forge-input" /></div>
            </div>
            <div><label className={labelClass}>Embarque</label><input placeholder="Endereço" required className="forge-input" /></div>
            <div><label className={labelClass}>Destino</label><input placeholder="Endereço" required className="forge-input" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Data/Hora Ida</label><input type="datetime-local" required className="forge-input" /></div>
              <div><label className={labelClass}>Data/Hora Retorno</label><input type="datetime-local" className="forge-input" /></div>
            </div>
            <div><label className={labelClass}>Briefing</label><textarea placeholder="Detalhes da operação" rows={3} className="forge-input resize-none" /></div>
            <div className="pt-2"><button type="button" onClick={() => setStep(2)} className="forge-btn w-full">Próximo →</button></div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Nome</label><input placeholder="Nome" required className="forge-input" /></div>
              <div><label className={labelClass}>E-mail</label><input type="email" placeholder="email" required className="forge-input" /></div>
              <div><label className={labelClass}>WhatsApp</label><input placeholder="(00) 00000-0000" required className="forge-input" /></div>
              <div><label className={labelClass}>Empresa</label><input placeholder="Razão social" className="forge-input" /></div>
            </div>
            <div className="pt-2 flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="forge-btn-outline flex-1">← Voltar</button>
              <button type="submit" className="forge-btn flex-1">Solicitar</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
