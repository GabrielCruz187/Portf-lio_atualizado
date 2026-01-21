"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ProjectImage } from "@/components/project-image";

const projects = [
  {
    title: "Turbo Luck",
    description:
      "Aplicacao web desenvolvida com Next.js e TypeScript, organizada de forma modular com componentes, contextos e logica interativa pensando na experiencia do usuario. Demonstra dominio de tecnologias modernas de frontend, estrutura de estados compartilhados com React Context e deploy seguro em Vercel.",
    image: "/images/turbo luck.png",
    tech: ["Next.js", "TypeScript", "React Context", "Vercel"],
    github: "https://github.com/GabrielCruz187/turbo_luck",
    demo: "https://turbo-luck.vercel.app/",
    featured: true,
    isLongImage: true,
  },
  {
    title: "Catálago de Carros e painel administrativo",
    description:
      "Plataforma web fullstack desenvolvida com Node.js no backend e React/TypeScript no frontend, organizada em camadas e com deploy continuo no Vercel. Conta com listagem de carros, interfaces de usuario dinamicas e integracao de APIs para comercio online de veiculos.",
    image: "/images/loja de carros.png",
    tech: ["React", "TypeScript", "Node.js", "API REST", "Vercel"],
    github: "https://github.com/GabrielCruz187/site_loja_de_carro",
    demo: "https://site-loja-de-carro.vercel.app/",
    featured: true,
    isLongImage: false,
  },
  {
    title: "SaaS Barbearia",
    description:
      "Sistema web desenvolvido em Next.js e TypeScript, criado como um produto SaaS em uso por cliente real. Possui arquitetura escalavel, estilizacao avancada com SASS e Tailwind CSS, foco em performance e base solida para expansao comercial.",
    image: "/images/barber spin.png",
    tech: ["Next.js", "TypeScript", "SASS", "Tailwind CSS", "MongoDB", "Prisma"],
    github: "https://github.com/GabrielCruz187/sass-barbearia",
    demo: "https://premio-barber.vercel.app/",
    featured: true,
    isLongImage: false,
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
                {/* Project Image with Scroll Animation */}
                <ProjectImage 
                  src={project.image} 
                  alt={project.title} 
                  isLongImage={project.isLongImage}
                  github={project.github}
                  demo={project.demo}
                />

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
              <a href="https://github.com/GabrielCruz187" target="_blank" rel="noopener noreferrer">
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

