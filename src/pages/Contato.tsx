import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle } from "lucide-react";

const Contato = () => {
  const info = [
    { icon: Mail, label: "E-mail", value: "ops@forgetransfer.com.br", href: "mailto:ops@forgetransfer.com.br" },
    { icon: Phone, label: "Telefone", value: "+55 11 99999-9999", href: "tel:+5511999999999" },
    { icon: MessageCircle, label: "WhatsApp", value: "+55 11 99999-9999", href: "https://wa.me/5511999999999" },
  ];

  return (
    <div className="min-h-screen bg-background md:pl-14">
      <Header />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-2 h-2 bg-primary" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Central de Comando</span>
            </div>
            <h1 className="text-4xl md:text-5xl text-foreground uppercase tracking-tight">
              <span className="text-primary">Contato</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-lg">
          <div className="forge-card p-8 md:p-12">
            <div className="space-y-6">
              {info.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 border border-border hover:border-primary/30 transition-colors group"
                >
                  <item.icon size={20} className="text-primary flex-shrink-0" />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mono">{item.label}</p>
                    <p className="text-foreground text-sm font-bold">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="copper-line my-8" />

            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="forge-btn block text-center w-full"
            >
              Canal Direto — WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contato;
