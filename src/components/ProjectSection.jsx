import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { SectionHeading, SectionEnd } from "./CodeWindow";

const projects = [
  {
    id: 1,
    title: "Easethetics",
    description: "Developed and maintained a cloud-based clinic management system built for aesthetic, cosmetic, dermatology clinics, and MedSpas. The platform streamlines daily clinic operations through integrated appointment scheduling, POS transactions, patient management, inventory tracking, employee management, reporting, and multi-branch operations.",
    image: "/projects/project8.png",
    tags: ["Python", "Django", "HTML", "CSS", "Javascript"],
    demoUrl: "https://easethetics.ph/",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "Easemart",
    description: "Developed and maintained a full-stack cross-border ecommerce platform for the medical aesthetics industry, focused on Korean beauty and clinic products. The platform supports large-scale product management, procurement workflows, membership systems, mobile commerce, and international distribution operations.",
    image: "/projects/project9.png",
    tags: ["Nextjs", "TailwindCSS"],
    demoUrl: "https://shop.easemart.kr/",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Easesupport",
    description: "Built an administrative and support portal for Easethetics, enabling centralized management of clinics and system operations. It includes tools for user and clinic administration, configuration management, monitoring, and support workflows to ensure smooth platform maintenance and operational oversight.",
    image: "/projects/project11.png",
    tags: ["Nextjs", "TailwindCSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 4,
    title: "Elena",
    description: "Developed a full-stack clinic management system for doctors and healthcare providers, featuring appointment scheduling, payment integrations, QR code scanning, patient importation, and role-based access control (RBAC). Implemented modules for laboratory management, clinic creation and administration, medical record exports (including diagnoses and patient records), and patient vital signs tracking with historical data management.",
    image: "/projects/project10.png",
    tags: ["Python", "Django", "Nextjs", "TailwindCSS"],
    demoUrl: "#",
    githubUrl: "#",
  },
  {
    id: 5,
    title: "FinFlow",
    description: "Your money, in motion. A financial command center for accounts, transactions, bills and budgets, with real-time balance updates across every account, row-level data isolation, recurring automation, installment billing and reports. Includes a demo account preloaded with six months of sample data.",
    image: "/projects/project12.png",
    tags: ["TailwindCSS", "Nextjs", "Supabase"],
    demoUrl: "https://jtd-finflow.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/finflow",
  },
  {
    id: 6,
    title: "Inventory Management System",
    description:"Track stock movements, monitor supply levels, and manage supplier relationships while maintaining organized product categories. Gain real-time insights through graphical reports and detailed records to support efficient inventory control, reduce shortages, and optimize warehouse operations.",
    image: "/projects/project4.png",
    tags: ["TailwindCSS", "Nextjs", "Supabase"],
    demoUrl: "https://jtd-inventory-management-system.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/InventoryManagementSystem",
  },
  {
    id: 7,
    title: "Money Tracker",
    description: "Effortlessly manage and monitor your money movements (on hold).",
    image: "/projects/project5.png",
    tags: ["TailwindCSS", "Nextjs", "Supabase"],
    demoUrl: "https://jtd-moneytracker.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/MoneyTracker",
  },

  {
    id: 8,
    title: "Coffee Shop",
    description: "Simplified viewing for coffee shops which display menu",
    image: "/projects/project7.png",
    tags: ["TailwindCSS", "Nextjs"],
    demoUrl: "https://coffee-shop-three-weld.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/CoffeeShop",
  },
  {
    id: 9,
    title: "Farmcycle",
    description: "An automated aquaponics",
    image: "/projects/project6.jpg",
    tags: ["Python", "Raspberry Pi", "Arduino", "Firebase"],
    demoUrl: "#",
    githubUrl: "https://github.com/jayvie2007/Farmcycle",
  },
  {
    id: 10,
    title: "Jresto",
    description: "A web application food selling system using django templates",
    image: "/projects/project3.png",
    tags: ["HTML", "CSS", "Javascript", "Django", "Django Templates", "Python"],
    demoUrl: "#",
    githubUrl: "https://github.com/jayvie2007/restoDjango",
  },
  {
    id: 11,
    title: "Student Management System",
    description:
      "A practice for creating an authentication using Django with templates and API",
    image: "/projects/project1.png",
    tags: ["HTML", "CSS", "Django", "Django Templates", "Python"],
    demoUrl: "#",
    githubUrl:
      "https://github.com/jayvie2007/DjangoStudentManagementSystemWithAPI",
  },
  {
    id: 12,
    title: "Buraindo",
    description:
      "My 4th year Capstone project a requirement for my bachelor degree in Information Technology",
    image: "/projects/project2.png",
    tags: ["Python", "Raspberry Pi", "Firebase"],
    demoUrl: "#",
    githubUrl: "https://github.com/jayvie2007/BuraindoCapstone",
  },
];

const slug = (title) => title.toLowerCase().replace(/\s+/g, "-");
const hasLink = (url) => url && url !== "#";

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <SectionHeading index="03" name="projects" comment="things i've built" />

        <p className="text-left font-mono text-sm text-muted-foreground mb-10 max-w-2xl">
          <span className="text-primary">$</span> ls -la ./projects{" "}
          <span className="text-syn-comment">
            # {projects.length} items, crafted with attention to detail,
            performance and user experience
          </span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group window card-hover flex flex-col text-left"
            >
              <div className="window-bar">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 truncate">~/projects/{slug(project.title)}</span>
              </div>

              <div className="h-44 overflow-hidden border-b border-border">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-mono text-lg font-bold mb-2">
                  <span className="text-primary">&gt; </span>
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-4 group-hover:line-clamp-none">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4 font-mono text-xs text-syn-prop">
                  {project.tags.map((tag) => (
                    <span key={tag}>#{tag.toLowerCase().replace(/\s+/g, "-")}</span>
                  ))}
                </div>

                <div className="mt-auto flex gap-4 font-mono text-xs">
                  {hasLink(project.demoUrl) && (
                    <a
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={project.demoUrl}
                    >
                      <ExternalLink size={14} /> live
                    </a>
                  )}
                  {hasLink(project.githubUrl) && (
                    <a
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors"
                      target="_blank"
                      rel="noopener noreferrer"
                      href={project.githubUrl}
                    >
                      <Github size={14} /> source
                    </a>
                  )}
                  {!hasLink(project.demoUrl) && !hasLink(project.githubUrl) && (
                    <span className="text-syn-comment">// private repo</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-left">
          <a
            className="code-button"
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.github.com/jayvie2007"
          >
            git clone github.com/jayvie2007 <ArrowRight size={16} />
          </a>
        </div>

        <SectionEnd />
      </div>
    </section>
  );
};
