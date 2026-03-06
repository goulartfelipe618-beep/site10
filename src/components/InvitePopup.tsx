import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Shield } from "lucide-react";

export const InvitePopup = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, delay: 1.5 }}
        className="fixed inset-0 z-[60] flex items-center justify-center bg-background/60 backdrop-blur-sm"
        onClick={() => setVisible(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, delay: 1.7 }}
          className="forge-card p-10 md:p-14 max-w-md mx-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield size={24} className="text-primary" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mono">Sistemas Operacionais</span>
          </div>
          <h3 className="text-2xl text-foreground mb-3 uppercase tracking-tight font-bold">
            Forge Transfer
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-8">
            Blindagem de alto nível, logística para grandes eventos e a precisão industrial que sua operação exige.
          </p>
          <button onClick={() => setVisible(false)} className="forge-btn w-full">
            Acessar
          </button>
          <button onClick={() => setVisible(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
