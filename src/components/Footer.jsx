import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative z-10 py-8 px-4 border-t border-border bg-card/60 font-mono text-xs">
      <div className="container flex flex-wrap gap-4 justify-between items-center">
        <p className="text-muted-foreground">
          <span className="text-syn-comment">// </span>&copy;{" "}
          {new Date().getFullYear()} JevTheDev. Built with{" "}
          <span className="text-syn-prop">React</span> +{" "}
          <span className="text-syn-prop">Tailwind</span>.
        </p>

        <a
          href="#hero"
          aria-label="Back to top"
          className="flex items-center gap-2 px-3 py-2 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
        >
          cd ~ <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
};
