import { useState } from "react";
import { cn } from "../lib/utils";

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

export const SkillsSection = () => {
  const [activeCategory, setActivateCategory] = useState("All");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "All" || skill.category === activeCategory,
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills </span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActivateCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 cursor-pointer",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bd-secondary",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols2 lg:grid-cols-3 gap-3">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>

              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease_out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>

              <div className="text-right mt-1">{skill.level}%</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
