import { Code, Cpu } from "lucide-react";
import { CodeWindow, SectionHeading, SectionEnd } from "./CodeWindow";

const K = ({ children }) => <span className="text-syn-keyword">{children}</span>;
const P = ({ children }) => <span className="text-syn-prop">{children}</span>;
const S = ({ children }) => <span className="text-syn-string">"{children}"</span>;
const N = ({ children }) => <span className="text-syn-number">{children}</span>;
const C = ({ children }) => <span className="text-syn-comment">{children}</span>;

const Line = ({ n, children }) => (
  <div className="flex">
    <span className="w-8 shrink-0 select-none text-right pr-4 text-syn-comment/60">
      {n}
    </span>
    <span className="min-w-0 break-words">{children}</span>
  </div>
);

const focus = [
  {
    icon: Code,
    title: "Web Development",
    text: "Creating responsive websites and web applications with modern frameworks.",
  },
  {
    icon: Cpu,
    title: "Internet of Things",
    text: "Programming smart hardware systems for automation, monitoring and connectivity.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading index="01" name="aboutMe" comment="who am i" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <CodeWindow
            title="developer.js"
            bodyClassName="font-mono text-[13px] md:text-sm leading-7 overflow-x-auto"
          >
            <Line n={1}><C>// Passionate Web Developer</C></Line>
            <Line n={2}><K>const</K> developer = {"{"}</Line>
            <Line n={3}>&nbsp;&nbsp;<P>name</P>: <S>Jayvie De Leon</S>,</Line>
            <Line n={4}>&nbsp;&nbsp;<P>role</P>: <S>Full-Stack Developer</S>,</Line>
            <Line n={5}>&nbsp;&nbsp;<P>location</P>: <S>Pampanga, PH</S>,</Line>
            <Line n={6}>&nbsp;&nbsp;<P>experience</P>: <N>3</N>, <C>// years</C></Line>
            <Line n={7}>&nbsp;&nbsp;<P>projects</P>: <N>12</N>,</Line>
            <Line n={8}>&nbsp;&nbsp;<P>focus</P>: [<S>APIs</S>, <S>Web</S>, <S>IoT</S>],</Line>
            <Line n={9}>&nbsp;&nbsp;<P>learning</P>: <K>true</K>,</Line>
            <Line n={10}>{"};"}</Line>
          </CodeWindow>

          <div className="space-y-6 text-left">
            <p className="text-muted-foreground leading-relaxed">
              With over 3 years of experience in web development, I specialize
              in integrating APIs on the client side. I also build Internet of
              Things projects with Arduino and Raspberry Pi.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I'm passionate about creating solutions for clients in need, while
              constantly learning new technologies and techniques to keep up
              with an industry that keeps evolving.
            </p>

            <div className="grid gap-4">
              {focus.map(({ icon, title, text }) => {
                const Icon = icon;
                return (
                <div key={title} className="window p-5 card-hover">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-md bg-primary/10 border border-primary/30">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-mono font-semibold">{title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{text}</p>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#contact" className="code-button">
                get_in_touch()
              </a>
              <a
                href="cv/JDL-Resume.pdf"
                download="Jayvie-De-Leon-Resume.pdf"
                className="code-button-outline"
              >
                download_cv()
              </a>
            </div>
          </div>
        </div>

        <SectionEnd />
      </div>
    </section>
  );
};
