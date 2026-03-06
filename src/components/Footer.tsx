import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="bg-card border-t border-border py-16">
    <div className="container mx-auto px-6 md:pl-20">
      <div className="copper-line mb-10 max-w-xs" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="text-primary font-bold text-lg tracking-[0.15em] mb-2">FORGE</p>
          <p className="text-xs text-muted-foreground mono">Industrial Premium Transfer</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4 font-bold">Nav</p>
          <div className="flex flex-col gap-2">
            {[
              { to: "/", label: "OPS" },
              { to: "/grupos", label: "FLEET" },
              { to: "/sobre", label: "ABOUT" },
              { to: "/contato", label: "CONTACT" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-xs text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4 font-bold">Contato</p>
          <div className="flex flex-col gap-2 text-xs text-muted-foreground mono">
            <span>ops@forgetransfer.com.br</span>
            <span>+55 11 99999-9999</span>
          </div>
        </div>
      </div>

      <div className="copper-line mt-10 mb-6 max-w-xs" />
      <p className="text-[9px] text-muted-foreground tracking-[0.3em] uppercase mono">
        © {new Date().getFullYear()} Forge Transfer — All Systems Operational
      </p>
    </div>
  </footer>
);
