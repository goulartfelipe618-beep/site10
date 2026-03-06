import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TransferForm } from "@/components/TransferForm";
import { motion } from "framer-motion";
import { Shield, Clock, Radio, Lock } from "lucide-react";
import industrialSedan from "@/assets/industrial-sedan.jpg";
import industrialInterior from "@/assets/industrial-interior.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background md:pl-14">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen flex items-end overflow-hidden pb-20 pt-20 md:pt-0">
        <div className="absolute inset-0">
          <img src={industrialSedan} alt="Sedan blindado em hangar industrial" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative container mx-auto px-6"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 bg-primary" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Operações Ativas</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl leading-[1] mb-6 text-foreground uppercase tracking-tight">
              Precisão<br />
              <span className="text-primary">Industrial</span><br />
              em cada operação
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-md">
              Blindagem de alto nível, logística para grandes eventos e a infraestrutura que operações complexas exigem.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#cotacao" className="forge-btn inline-block">
                Solicitar Cotação
              </a>
              <a href="#frota" className="forge-btn-outline inline-block">
                Ver Frota
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* KPIs */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl">
            {[
              { value: "99.8%", label: "Pontualidade" },
              { value: "NÍVEL IV", label: "Blindagem" },
              { value: "24/7", label: "Operações" },
              { value: "+500", label: "Eventos/ano" },
            ].map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-3xl md:text-4xl text-primary font-bold tracking-tight">{kpi.value}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1 mono">{kpi.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet */}
      <section id="frota" className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 bg-primary" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Ativos</span>
          </div>
          <h2 className="text-3xl md:text-4xl text-foreground uppercase tracking-tight mb-12">
            Frota <span className="text-primary">Blindada</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="forge-card overflow-hidden"
            >
              <img src={industrialSedan} alt="Sedan blindado" className="w-full aspect-[16/10] object-cover" />
              <div className="p-6">
                <h3 className="text-lg text-foreground uppercase tracking-tight font-bold mb-2">Sedan Blindado</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Blindagem Nível III-A a IV. Chassi reforçado, vidros balísticos e sistema de comunicação dedicado.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="forge-card overflow-hidden"
            >
              <img src={industrialInterior} alt="Interior tático" className="w-full aspect-[16/10] object-cover" />
              <div className="p-6">
                <h3 className="text-lg text-foreground uppercase tracking-tight font-bold mb-2">Interior Tático</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Couro reforçado, detalhes em cobre, isolamento acústico e sistema de rastreamento em tempo real.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Shield, title: "Blindagem", desc: "Até Nível IV certificado" },
                { icon: Clock, title: "Logística", desc: "Coordenação em tempo real" },
                { icon: Radio, title: "Comunicação", desc: "Canal dedicado criptografado" },
                { icon: Lock, title: "Segurança", desc: "Escoltas e batedores" },
              ].map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <f.icon size={24} className="text-primary mb-3" strokeWidth={1.5} />
                  <p className="text-sm text-foreground uppercase tracking-wider font-bold mb-1">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="cotacao" className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <TransferForm />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
