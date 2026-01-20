"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const technologies = [
  {
    name: "JavaScript",
    icon: "JS",
    color: "from-yellow-400 to-yellow-600",
    description: "ES6+, async/await, módulos",
  },
  {
    name: "TypeScript",
    icon: "TS",
    color: "from-blue-400 to-blue-600",
    description: "Tipagem estática, interfaces",
  },
  {
    name: "React",
    icon: "Re",
    color: "from-cyan-400 to-cyan-600",
    description: "Hooks, Context, Performance",
  },
  {
    name: "Vue.js",
    icon: "Vue",
    color: "from-emerald-400 to-emerald-600",
    description: "Composition API, Vuex, Nuxt",
  },
  {
    name: "Next.js",
    icon: "Nx",
    color: "from-neutral-400 to-neutral-600",
    description: "SSR, SSG, API Routes",
  },
  {
    name: "Node.js",
    icon: "No",
    color: "from-green-400 to-green-600",
    description: "Express, APIs escaláveis",
  },
  {
    name: "SQL",
    icon: "SQL",
    color: "from-sky-400 to-sky-600",
    description: "PostgreSQL, MySQL, queries",
  },
  {
    name: "APIs REST",
    icon: "API",
    color: "from-purple-400 to-purple-600",
    description: "Design, integração, consumo",
  },
  {
    name: "MongoDB",
    icon: "Mg",
    color: "from-green-500 to-green-700",
    description: "NoSQL, agregações, indexação",
  },
  {
    name: "Firebase",
    icon: "Fb",
    color: "from-orange-400 to-orange-600",
    description: "Auth, Firestore, Hosting",
  },
  {
    name: "Prisma",
    icon: "Pr",
    color: "from-indigo-400 to-indigo-600",
    description: "ORM moderno, migrations",
  },
  {
    name: "Git/GitHub",
    icon: "Git",
    color: "from-gray-400 to-gray-600",
    description: "Versionamento, CI/CD",
  },
];

export function StackSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stack" className="py-24 md:py-32 relative">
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
              Stack & Tecnologias
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Ferramentas que{" "}
              <span className="gradient-text">domino</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tecnologias que utilizo no dia a dia para criar soluções robustas
              e escaláveis
            </p>
          </motion.div>

          {/* Tech Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass p-4 md:p-5 rounded-xl text-center group cursor-default relative overflow-hidden"
              >
                {/* Gradient background on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  <div className="text-lg md:text-xl font-bold font-mono mb-2 md:mb-3 group-hover:scale-110 transition-transform duration-300 bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">
                    {tech.icon}
                  </div>
                  <h3 className="font-semibold mb-1 text-xs md:text-sm">{tech.name}</h3>
                  <p className="text-[10px] md:text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                    {tech.description}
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
