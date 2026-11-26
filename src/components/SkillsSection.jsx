import { useState } from "react";
import { cn } from "../lib/utils";
import { SectionHeading, SectionEnd } from "./CodeWindow";

const skills = [
  {
    name: "HTML",
    level: 70,
    category: "Frontend",
  },
  {
    name: "CSS",
    level: 70,
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    level: 80,
    category: "Frontend",
  },
  {
    name: "React",
    level: 70,
    category: "Frontend",
  },
  {
    name: "Next.js",
    level: 80,
    category: "Frontend",
  },
  {
    name: "Vite",
    level: 60,
    category: "Frontend",
  },
  {
    name: "JavaScript",
    level: 60,
    category: "Frontend",
  },
  {
    name: "Django Templates",
    level: 70,
    category: "Frontend",
  },
  {
    name: "VB.NET (WinForms) ",
    level: 60,
    category: "Frontend",
  },

  {
    name: "Python",
    level: 90,
    category: "Backend",
  },
  {
    name: "Django",
    level: 90,
    category: "Backend",
  },
  {
    name: "Stytch",
    level: 60,
    category: "Backend",
  },

  {
    name: "Raspberry Pi",
    level: 70,
    category: "IoT",
  },
  {
    name: "Arduino",
    level: 60,
    category: "IoT",
  },

  {
    name: "PostgreSQL",
    level: 80,
    category: "Database",
  },
  {
    name: "MySQL",
    level: 80,
    category: "Database",
  },
  {
    name: "Firebase",
    level: 70,
    category: "Database",
  },
  {
    name: "Supabase",
    level: 60,
    category: "Database",
  },
  {
    name: "Redis",
    level: 75,
    category: "Database",
  },

  {
    name: "Docker",
    level: 60,
    category: "DevOps",
  },
  {
    name: "Github",
    level: 80,
    category: "DevOps",
  },
  {
    name: "Vercel",
    level: 70,
    category: "DevOps",
  },

  {
    name: "Postman",
    level: 75,
    category: "Tools",
  },
  {
    name: "Blender",
    level: 60,
    category: "Tools",
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "IoT",
  "Database",
  "DevOps",
  "Tools",
];

const BAR_CELLS = 20;

const AsciiBar = ({ level }) => {
  const filled = Math.round((level / 100) * BAR_CELLS);
  return (
    <span className="whitespace-pre">
      <span className="text-muted-foreground">[</span>
      <span className="text-primary">{"█".repeat(filled)}</span>
      <span className="text-muted-foreground/40">
        {"░".repeat(BAR_CELLS - filled)}
      </span>
      <span className="text-muted-foreground">]</span>
    </span>
  );
};

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "All" || skill.category === activeCategory,
  );

  const fileName = (c) => (c === "All" ? "all" : c.toLowerCase()) + ".json";

  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading index="02" name="skills" comment="what i work with" />

        <div className="window">
          {/* Editor tabs */}
          <div
            role="tablist"
            className="flex overflow-x-auto bg-titlebar border-b border-border font-mono text-xs"
          >
            {categories.map((category) => (
              <button
                key={category}
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2.5 border-r border-border whitespace-nowrap transition-colors cursor-pointer",
                  activeCategory === category
                    ? "bg-card text-foreground shadow-[inset_0_2px_0_var(--primary)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {fileName(category)}
              </button>
            ))}
          </div>

          <div className="p-5 font-mono text-[13px] md:text-sm text-left overflow-x-auto">
            <p className="text-muted-foreground mb-2">[</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between gap-4 py-1.5 pl-4 rounded hover:bg-secondary/60"
                >
                  <span className="text-syn-string truncate">
                    "{skill.name.trim()}"
                  </span>
                  <span className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline">
                      <AsciiBar level={skill.level} />
                    </span>
                    <span className="text-syn-number w-10 text-right">
                      {skill.level}%
                    </span>
                  </span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground mt-2">]</p>
          </div>
        </div>

        <SectionEnd />
      </div>
    </section>
  );
};
