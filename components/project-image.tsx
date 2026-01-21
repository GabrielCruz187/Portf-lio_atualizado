"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectImageProps {
  src: string;
  alt: string;
  isLongImage?: boolean;
  github?: string;
  demo?: string;
}

export function ProjectImage({ 
  src, 
  alt, 
  isLongImage = false,
  github = "#",
  demo = "#"
}: ProjectImageProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative h-52 md:h-56 bg-gradient-to-br from-primary/10 to-accent/10 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isLongImage ? (
        <motion.div
          className="absolute w-full"
          initial={{ y: 0 }}
          animate={{ 
            y: isHovered ? "-65%" : "0%" 
          }}
          transition={{ 
            duration: isHovered ? 5 : 0.8, 
            ease: isHovered ? "linear" : "easeOut"
          }}
        >
          <Image
            src={src || "/placeholder.svg"}
            alt={alt}
            width={800}
            height={2400}
            className="w-full h-auto object-cover object-top"
            priority
          />
        </motion.div>
      ) : (
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          fill
          className="object-cover object-top"
          priority
        />
      )}
      
      {/* Hover overlay with buttons */}
      <motion.div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center gap-4 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{ pointerEvents: isHovered ? "auto" : "none" }}
      >
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full h-12 w-12 shadow-lg"
          asChild
        >
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="h-5 w-5" />
          </a>
        </Button>
        <Button
          size="icon"
          variant="default"
          className="rounded-full h-12 w-12 shadow-lg"
          asChild
        >
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ExternalLink className="h-5 w-5" />
          </a>
        </Button>
      </motion.div>

      {/* Scroll hint for long images */}
      {isLongImage && !isHovered && (
        <motion.div 
          className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-muted-foreground bg-background/70 backdrop-blur-sm px-3 py-1 rounded-full z-10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Passe o mouse para rolar
        </motion.div>
      )}
    </div>
  );
}
