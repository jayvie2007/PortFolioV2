import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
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
    id: 2,
    title: "Buraindo",
    description:
      "My 4th year Capstone project a requirement for my bachelor degree in Information Technology",
    image: "/projects/project2.png",
    tags: ["Python", "Raspberry Pi", "Firebase"],
    demoUrl: "#",
    githubUrl: "https://github.com/jayvie2007/BuraindoCapstone",
  },
  {
    id: 3,
    title: "Farmcycle",
    description: "An automated aquaponics",
    image: "/projects/project6.jpg",
    tags: ["Python", "Raspberry Pi", "Arduino", "Firebase"],
    demoUrl: "#",
    githubUrl: "https://github.com/jayvie2007/Farmcycle",
  },
  {
    id: 4,
    title: "Jresto",
    description: "A web application food selling system using django templates",
    image: "/projects/project3.png",
    tags: ["HTML", "CSS", "Javascript", "Django", "Django Templates", "Python"],
    demoUrl: "#",
    githubUrl: "https://github.com/jayvie2007/restoDjango",
  },
  {
    id: 5,
    title: "Inventory Management System",
    description:
      "Track stock movements, manage suppliers, and optimize your warehouse operations",
    image: "/projects/project4.png",
    tags: ["TailwindCSS", "Nextjs", "Supabase"],
    demoUrl: "https://jtd-inventory-management-system.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/InventoryManagementSystem",
  },
  {
    id: 6,
    title: "Money Tracker",
    description: "Effortlessly manage and monitor your money movements.",
    image: "/projects/project5.png",
    tags: ["TailwindCSS", "Nextjs", "Supabase"],
    demoUrl: "https://jtd-moneytracker.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/MoneyTracker",
  },
  {
    id: 7,
    title: "Coffee Shop",
    description: "Simplified viewing for coffee shops which display menu",
    image: "/projects/project7.png",
    tags: ["TailwindCSS", "Nextjs"],
    demoUrl: "https://coffee-shop-three-weld.vercel.app/",
    githubUrl: "https://github.com/jayvie2007/CoffeeShop",
  },
  {
    id: 8,
    title: "Easethetics — Clinic Management System",
    description: "Developed and maintained a cloud-based clinic management system built for aesthetic, cosmetic, dermatology clinics, and MedSpas. The platform streamlines daily clinic operations through integrated appointment scheduling, POS transactions, patient management, inventory tracking, employee management, reporting, and multi-branch operations.",
    image: "/projects/project8.png",
    tags: ["Python", "Django", "HTML", "CSS", "Javascript"],
    demoUrl: "https://easethetics.ph//",
    githubUrl: "#",
  },
  {
    id: 9,
    title: "Easemart",
    description: "Developed and maintained a full-stack cross-border ecommerce platform for the medical aesthetics industry, focused on Korean beauty and clinic products. The platform supports large-scale product management, procurement workflows, membership systems, mobile commerce, and international distribution operations.",
    image: "/projects/project9.png",
    tags: ["Nextjs", "TailwindCSS"],
    demoUrl: "https://shop.easemart.kr/",
    githubUrl: "#",
  },
];

export const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Featured <span className="text-primary"> Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium rounded-full border bg-primary/20 text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      target="_blank"
                      href={project.demoUrl}
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                      target="_blank"
                      href={project.githubUrl}
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://www.github.com/jayvie2007"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
