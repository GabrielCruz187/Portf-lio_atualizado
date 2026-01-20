"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Rocket, Users, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Código limpo, organizado e de fácil manutenção",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Aplicações otimizadas e prontas para escalar",
  },
  {
    icon: Users,
    title: "Colaboração",
    description: "Facilidade em entender arquiteturas existentes",
  },
  {
    icon: Zap,
    title: "Agilidade",
    description: "Do levantamento de requisitos ao deploy",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 relative">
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
              Sobre Mim
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Transformando ideias em{" "}
              <span className="gradient-text">realidade digital</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                Sou desenvolvedor Full Stack, com experiência prática no
                desenvolvimento, manutenção e evolução de aplicações web. Atuo
                desde o levantamento de requisitos até o deploy, sempre focado
                em performance, organização de código e experiência do usuário.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Como freelancer, já trabalhei com sistemas em produção, painéis
                administrativos e produtos pensados para escalar, resolvendo
                problemas reais de negócio com tecnologia.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Meu foco está em criar soluções que não apenas funcionam, mas
                que são escaláveis, bem documentadas e fáceis de manter.
              </p>

              {/* Location Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.4 }}
                className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full"
              >
                <span className="text-2xl">📍</span>
                <span className="text-sm text-muted-foreground">
                  Passo Fundo – RS | Disponível para mudança
                </span>
              </motion.div>
            </motion.div>

            {/* Highlights Grid */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass p-6 rounded-xl group cursor-default"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
