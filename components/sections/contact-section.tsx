"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, Linkedin, MessageCircle, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactLinks = [
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/gabrielsilvacruz/",
    color: "hover:bg-blue-500/20 hover:border-blue-500/50",
    description: "Conecte-se comigo",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/GabrielCruz187",
    color: "hover:bg-gray-500/20 hover:border-gray-500/50",
    description: "Veja meus projetos",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/54981489610",
    color: "hover:bg-green-500/20 hover:border-green-500/50",
    description: "Envie uma mensagem",
  },
];

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-mono text-sm uppercase tracking-wider">
              Contato
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Vamos{" "}
              <span className="gradient-text">trabalhar juntos</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              Estou aberto a oportunidades como Desenvolvedor Full Stack.
               Disponível para atuação presencial ou híbrida.
            </p>
          </motion.div>

          {/* Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass rounded-3xl p-8 md:p-12"
          >
            {/* Info badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm"
              >
                <MapPin className="h-4 w-4 text-primary" />
                <span>Constantina – RS</span>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-sm"
              >
                <Mail className="h-4 w-4 text-primary" />
                <span>Disponível para contato</span>
              </motion.div>
            </div>

            {/* Contact Links */}
            <div className="grid sm:grid-cols-3 gap-3 md:gap-4 mb-10">
              {contactLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex flex-col items-center gap-3 p-6 rounded-2xl border border-border bg-background/50 transition-all duration-300 ${link.color}`}
                >
                  <link.icon className="h-8 w-8" />
                  <span className="font-semibold">{link.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {link.description}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="text-center"
            >
              <p className="text-muted-foreground mb-6">
                Prefere email? Entre em contato diretamente:
              </p>
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 group"
                asChild
              >
                <a href="mailto:contato@exemplo.com">
                  <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  gabi_cruzzzzz10@outlook.com
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
