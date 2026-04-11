"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const GithubIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-7a5.2 5.2 0 0 0-1.4-3.7 4.8 4.8 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.5 12.5 0 0 0-6.6 0C4.8 2.6 3.7 3 3.7 3a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.7c0 5.5 3 6.7 6 7a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const projects = [
  {
    title: "Udemy Clone Website",
    image: "/udemy.png",
    description: "A full-stack e-learning platform clone replicating Udemy's core features — including user authentication, course management, and responsive layouts, powered by a robust backend and seamless frontend experience.",
    live: "https://udemy-frontend-c17ogpgjr-afsana-fazils-projects.vercel.app/"
  },
  {
    title: "VELOURÉ & CO. (E-Commerce)",
    image: "/Veloure-co-website.png",
    description: "A sleek, luxury e-commerce storefront with elegant product displays, smooth UI interactions, and a mobile-first design crafted to deliver a premium shopping experience.",
    live: "https://veloure-co.vercel.app/"
  },
  {
    title: "Book Haven Website",
    image: "/book-haven.png",
    description: "A clean and inviting online bookstore interface featuring curated book listings, genre browsing, and a warm aesthetic designed to make discovering your next read effortless.",
    live: "https://book-haven-six-sigma.vercel.app/"
  },
  {
    title: "Teacher Portfolio",
    image: "/portfolio.png",
    description: "A scholarly and inspiring portfolio for Baina F S — Physics teacher with B.Sc., M.Sc., and B.Ed. in Physics — showcasing a decade of teaching excellence, board exam achievements, and a passion for making the universe click for every student.",
    live: "https://baina-portfolio.vercel.app/"
  },
];

export function Projects() {
  return (
    <section id="projects" className="w-full py-20 bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Featured Work</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A selection of placeholder projects demonstrating my ability to build complex, responsive, and beautiful user interfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col rounded-2xl bg-background border border-border shadow-sm overflow-hidden hover:shadow-md hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative h-48 w-full bg-muted overflow-hidden flex items-center justify-center border-b border-border p-6">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-blue-500/20 rounded-lg flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                  <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                  <a href={project.live} target="blank" className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors ml-auto">
                    Live Demo <ExternalLink className="w-4 h-4 ml-1.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
