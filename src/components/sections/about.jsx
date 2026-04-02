"use client";
import { motion } from "framer-motion";
import { MessageSquare, Code, GraduationCap } from "lucide-react";

export function About() {
  return (
    <section id="about" className="w-full py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              I am a passionate <strong className="text-foreground">Frontend Developer</strong> who uniquely blends technical expertise with excellent communication skills. My journey into tech is driven by a deep desire to build digital products that are not only performant but also incredibly intuitive for the end user.
            </p>
            <p>
              Holding a <strong className="text-foreground">BA in Communicative English from Iqbal College, Peringammala</strong>, I excel at understanding user needs, articulating complex technical concepts, and collaborating effectively with global teams.
            </p>
            <p>
              Since <strong className="text-foreground">December 2025</strong>, I have been honing my practical skills as a <strong className="text-foreground">Full Stack Developer at Talrop</strong>. There, I discovered my true passion for the frontend—creating the interactive, visual layer that people touch and experience every day. I thrive in responsive development, modern frameworks, and pixel-perfect design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:border-primary/50 transition-colors">
              <Code className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground text-lg mb-2">Frontend Focused</h3>
              <p className="text-sm text-muted-foreground">Specialized in modern web architectures and responsive typography.</p>
            </div>
            <div className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:border-primary/50 transition-colors">
              <MessageSquare className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground text-lg mb-2">Clear Communicator</h3>
              <p className="text-sm text-muted-foreground">My linguistics background ensures clear code, docs, and human interaction.</p>
            </div>
            <div className="p-6 bg-background rounded-2xl border border-border shadow-sm hover:border-primary/50 transition-colors sm:col-span-2">
              <GraduationCap className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold text-foreground text-lg mb-2">Continuous Learner</h3>
              <p className="text-sm text-muted-foreground">Presently excelling at Talrop, rapidly adapting to new stacks, and always keeping up with global UI/UX trends.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
