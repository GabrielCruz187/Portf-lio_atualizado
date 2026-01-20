"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  CheckCircle2,
  Target,
  Code,
  Puzzle,
  TrendingUp,
} from "lucide-react";

const differentials = [
  {
    icon: CheckCircle2,
    title: "Experiência real em produção",
    description:
      "Sistemas que funcionam no mundo real, com usuários ativos e demandas constantes.",
  },
  {
    icon: Target,
    title: "Perfil orientado a solução",
    description:
      "Foco em resolver problemas de negócio, não apenas escrever código.",
  },
  {
    icon: Code,
    title: "Código limpo e organizado",
    description:
      "Arquitetura bem estruturada, fácil de manter e escalar.",
  },
  {
    icon: Puzzle,
    title: "Facilidade com arquiteturas existentes",
    description:
      "Capacidade de entender e evoluir projetos legados com agilidade.",
  },
  {
    icon: TrendingUp,
    title: "Foco em crescimento constante",
    description:
      "Aprendizado contínuo e evolução técnica como prioridade.",
  },
];

export function DifferentialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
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
              Diferenciais
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Por que{" "}
              <span className="gradient-text">trabalhar comigo</span>
            </h2>
          </motion.div>

          {/* Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {differentials.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass p-6 rounded-2xl group cursor-default relative overflow-hidden"
              >
                {/* Animated border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, var(--primary) 0%, var(--accent) 50%, var(--primary) 100%)",
                    padding: "1px",
                  }}
                >
                  <div className="w-full h-full bg-card rounded-2xl" />
                </motion.div>

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
