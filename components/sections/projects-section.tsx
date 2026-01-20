"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Dashboard Analytics",
    description:
      "Painel administrativo completo com visualização de dados em tempo real, gráficos interativos e relatórios automatizados. Desenvolvido com foco em performance e UX.",
    image: "/projects/dashboard.jpg",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Recharts"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "E-commerce Platform",
    description:
      "Plataforma de e-commerce escalável com gestão de produtos, carrinho de compras, integração com gateways de pagamento e painel administrativo.",
    image: "/projects/ecommerce.jpg",
    tech: ["React", "Node.js", "MongoDB", "Stripe", "Redis"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    title: "SaaS Management Tool",
    description:
      "Sistema SaaS para gestão empresarial com multi-tenancy, autenticação robusta, controle de permissões e integrações com APIs externas.",
    image: "/projects/saas.jpg",
    tech: ["Next.js", "TypeScript", "Firebase", "Tailwind CSS"],
    github: "#",
    demo: "#",
    featured: false,
  },
  {
    title: "Real-time Chat App",
    description:
      "Aplicação de chat em tempo real com salas, mensagens privadas, notificações push e sincronização entre dispositivos.",
    image: "/projects/chat.jpg",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "#",
    demo: "#",
    featured: false,
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-mono text-sm uppercase tracking-wider">
              Projetos
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Trabalhos{" "}
              <span className="gradient-text">em destaque</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Aplicações Full Stack desenvolvidas com foco em performance,
              escalabilidade e manutenção em ambiente de produção
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className={`glass rounded-2xl overflow-hidden group ${
                  project.featured ? "md:col-span-1" : ""
                }`}
              >
                {/* Project Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="text-6xl opacity-30"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    >
                      {"</>"}
                    </motion.div>
                  </div>
                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  >
                    <div className="flex gap-4">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="rounded-full"
                        asChild
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-5 w-5" />
                        </a>
                      </Button>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="rounded-full"
                        asChild
                      >
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      </Button>
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" className="group bg-transparent" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                Ver mais no GitHub
                <Github className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
