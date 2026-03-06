import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: "/", label: "OPS" },
    { to: "/grupos", label: "FLEET" },
    { to: "/sobre", label: "ABOUT" },
    { to: "/contato", label: "CONTACT" },
  ];

  return (
    <>
      {/* Vertical sidebar nav — desktop */}
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 z-50 w-14 flex-col items-center py-8 bg-card/90 backdrop-blur border-r border-border">
        <Link to="/" className="text-primary font-bold text-xs tracking-widest mb-12" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
          FORGE
        </Link>

        <div className="flex flex-col items-center gap-6 flex-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-[9px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                location.pathname === l.to
                  ? "text-primary font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="w-6 copper-line" style={{ writingMode: 'horizontal-tb' }} />
      </nav>

      {/* Mobile header */}
      <header className="md:hidden fixed top-0 w-full z-50 bg-card/95 backdrop-blur border-b border-border">
        <div className="px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-primary font-bold text-sm tracking-[0.2em]">FORGE</Link>
          <button className="text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[57px] left-0 right-0 z-40 overflow-hidden bg-card/95 backdrop-blur border-b border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className={`text-xs tracking-[0.15em] uppercase py-2 ${
                    location.pathname === l.to ? "text-primary font-bold" : "text-muted-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Metallic brushed anchor button */}
      <a
        href="#cotacao"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 brushed-metal flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
        aria-label="Cotação"
      >
        <ChevronDown size={20} className="text-primary" />
      </a>
    </>
  );
};
