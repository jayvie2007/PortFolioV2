import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { CodeWindow } from "./CodeWindow";

const ROLES = [
  "Full-Stack Web Developer",
  "Django & Next.js Engineer",
  "IoT Tinkerer",
];

/** Types a list of strings one after another, deleting between them. */
const useTypewriter = (words, { typeMs = 70, deleteMs = 35, holdMs = 1800 } = {}) => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = holdMs;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, typeMs, deleteMs, holdMs]);

  return text;
};

export const HeroSection = () => {
  const role = useTypewriter(ROLES);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-16"
    >
      <div className="container max-w-4xl mx-auto z-10 text-left">
        <p className="font-mono text-sm text-primary mb-4 opacity-0 animate-fade-in">
          Hello, World! 👋 my name is
        </p>

        <h1 className="font-mono text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight opacity-0 animate-fade-in [animation-delay:150ms]">
          Jayvie <span className="text-primary">De Leon</span>
        </h1>

        <p className="font-mono text-xl md:text-3xl text-muted-foreground mt-4 h-[1.5em] opacity-0 animate-fade-in [animation-delay:300ms]">
          <span className="text-syn-keyword">&gt; </span>
          {role}
          <span className="cursor ml-1" />
        </p>

        <CodeWindow
          title="jev@portfolio: ~"
          className="mt-10 opacity-0 animate-fade-in [animation-delay:450ms]"
          bodyClassName="font-mono text-sm md:text-base leading-relaxed space-y-1"
        >
          <p>
            <span className="text-primary">$</span> whoami
          </p>
          <p className="text-muted-foreground">
            I create efficient and reliable web applications, including
            healthcare and inventory management systems, designed to streamline
            operations and improve productivity.
          </p>
          <p className="pt-2">
            <span className="text-primary">$</span> ls ./stack
          </p>
          <p className="text-syn-prop flex flex-wrap gap-x-4">
            {["python", "django", "nextjs", "react", "postgresql", "docker"].map(
              (s) => (
                <span key={s}>{s}</span>
              ),
            )}
          </p>
          <p className="pt-2">
            <span className="text-primary">$</span> <span className="cursor" />
          </p>
        </CodeWindow>

        <div className="mt-8 flex flex-wrap gap-4 opacity-0 animate-fade-in [animation-delay:600ms]">
          <a href="#projects" className="code-button">
            ./view-my-work
          </a>
          <a href="#contact" className="code-button-outline">
            ./contact-me
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center font-mono text-xs text-muted-foreground animate-bounce"
      >
        <span className="mb-1">scroll</span>
        <ArrowDown className="h-4 w-4 text-primary" />
      </a>
    </section>
  );
};
