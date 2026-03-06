import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GroupForm } from "@/components/GroupForm";
import { motion } from "framer-motion";
import industrialFleet from "@/assets/industrial-fleet.jpg";
import industrialSedan from "@/assets/industrial-sedan.jpg";
import industrialInterior from "@/assets/industrial-interior.jpg";

const fleetData = [
  { vehicle: "Sedan Blindado", pax: "1-3", armor: "III-A / IV", comms: "Rádio + GPS", luggage: "3 malas" },
  { vehicle: "SUV Tático", pax: "1-5", armor: "III-A / IV", comms: "Rádio + GPS", luggage: "5 malas" },
  { vehicle: "Van Executiva", pax: "6-14", armor: "III-A", comms: "GPS central", luggage: "14 malas" },
  { vehicle: "Ônibus Blindado", pax: "15-40", armor: "III-A", comms: "Central tática", luggage: "40 malas" },
];

const gallery = [
  { img: industrialFleet, title: "Frota Alinhada", desc: "Operação coordenada com veículos blindados em formação." },
  { img: industrialSedan, title: "Sedan Operacional", desc: "Pronto para missões de alta complexidade logística." },
  { img: industrialInterior, title: "Cabine Tática", desc: "Interior reforçado com detalhes em cobre e comunicação dedicada." },
];

const Grupos = () => {
  return (
    <div className="min-h-screen bg-background md:pl-14">
      <Header />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-primary" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Operações de Frota</span>
            </div>
            <h1 className="text-4xl md:text-5xl text-foreground uppercase tracking-tight max-w-lg">
              Logística para <span className="text-primary">grandes eventos</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl space-y-6">
            {gallery.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="forge-card overflow-hidden flex flex-col md:flex-row"
              >
                <div className="md:w-2/5 flex-shrink-0">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover aspect-[4/3] md:aspect-auto" />
                </div>
                <div className="p-8 flex flex-col justify-center flex-1">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-primary mono mb-2">0{i + 1}</p>
                  <h3 className="text-xl text-foreground uppercase tracking-tight font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capacity Table */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-2 h-2 bg-primary" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Especificações</span>
          </div>
          <h2 className="text-3xl text-foreground uppercase tracking-tight mb-10">
            Capacidade <span className="text-primary">Técnica</span>
          </h2>

          <div className="max-w-5xl">
            <div className="forge-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold">Veículo</th>
                      <th className="text-left px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold">PAX</th>
                      <th className="text-left px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold">Blindagem</th>
                      <th className="text-left px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold">Comms</th>
                      <th className="text-left px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-muted-foreground font-bold">Bagagem</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fleetData.map((row, i) => (
                      <tr key={row.vehicle} className={`border-t border-border ${i % 2 === 0 ? "bg-card" : "bg-secondary/50"}`}>
                        <td className="px-6 py-4 text-foreground font-bold text-xs uppercase">{row.vehicle}</td>
                        <td className="px-6 py-4 text-muted-foreground mono text-xs">{row.pax}</td>
                        <td className="px-6 py-4 text-primary mono text-xs font-bold">{row.armor}</td>
                        <td className="px-6 py-4 text-muted-foreground mono text-xs">{row.comms}</td>
                        <td className="px-6 py-4 text-muted-foreground mono text-xs">{row.luggage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <GroupForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Grupos;
