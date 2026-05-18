import { ArrowRight, ExternalLink, Github } from "lucide-react";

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
    title: "Finflow",
    description: "Effortlessly manage and monitor your financial transactions with ease. Track expenses and income in real time, with support for installment billing, payment terms, and due date management to ensure accurate and timely financial tracking.",
    image: "/projects/project12.png",
    tags: ["TailwindCSS", "Nextjs", "Supabase"],
    demoUrl: "https://jtd-finflow.vercel.app/dashboard/",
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
