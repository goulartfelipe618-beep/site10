import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Shield, Clock, Radio, Lock, Eye, Truck } from "lucide-react";

const Sobre = () => {
  return (
    <div className="min-h-screen bg-background md:pl-14">
      <Header />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-primary" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Sobre a Operação</span>
            </div>
            <h1 className="text-4xl md:text-5xl text-foreground uppercase tracking-tight max-w-lg">
              Forjados na <span className="text-primary">precisão</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-muted-foreground leading-[1.8]">
                A Forge Transfer foi construída sobre um princípio: operações complexas exigem infraestrutura industrial. Não somos um serviço de transporte convencional — somos uma central de operações logísticas com frota blindada própria.
              </p>

              <p className="text-muted-foreground leading-[1.8]">
                Cada veículo é mantido com rigor militar. Cada motorista é treinado em protocolos de segurança avançados. Cada rota é mapeada e monitorada em tempo real por nossa central de comando.
              </p>

              <p className="text-muted-foreground leading-[1.8]">
                De grandes eventos corporativos a escoltas presidenciais, da logística de convenções à transferência segura de executivos — nossa engrenagem não falha.
              </p>
            </motion.div>

            <div className="copper-line my-12 max-w-xs" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 md:grid-cols-6 gap-6"
            >
              {[
                { icon: Shield, label: "Blindagem" },
                { icon: Clock, label: "Logística" },
                { icon: Radio, label: "Comms" },
                { icon: Lock, label: "Segurança" },
                { icon: Eye, label: "Vigilância" },
                { icon: Truck, label: "Frota" },
              ].map((d) => (
                <div key={d.label}>
                  <d.icon size={20} className="text-primary mb-2" strokeWidth={1.5} />
                  <p className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground mono">{d.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
