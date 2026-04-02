"use client";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="w-full py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Experience & Education</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Experience Item */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative pl-8 sm:pl-32 py-6 group"
          >
            <div className="font-medium text-primary mb-1 sm:mb-0 sm:absolute sm:left-0 sm:top-8 sm:w-28 text-sm">
              <span className="flex items-center text-muted-foreground mb-1"><Calendar className="w-3 h-3 mr-1"/> Dec 2025 - Present</span>
            </div>
            <div className="flex flex-col items-center absolute left-0 sm:left-28 top-8 bottom-0 -translate-x-1/2">
              <div className="w-3 h-3 bg-primary rounded-full z-10 ring-4 ring-background group-hover:scale-125 transition-transform"></div>
              <div className="w-0.5 h-full bg-border group-hover:bg-primary/50 transition-colors"></div>
            </div>
            
            <div className="bg-muted/50 rounded-2xl p-6 border border-border shadow-sm hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-primary/10 p-2 rounded-lg"><Briefcase className="w-5 h-5 text-primary" /></div>
                <div>
                  <h3 className="text-xl font-bold text-foreground"> Junior Full Stack Developer</h3>
                  <h4 className="text-sm font-medium text-muted-foreground">Talrop, Ribos</h4>
                </div>
              </div>
              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                Contributing to real-world development projects with a focus on modern web technologies. Bridging the gap between robust backend systems and beautiful, responsive frontend interfaces. Enhancing teamwork, agile methodologies, and scalable code practices.
              </p>
            </div>
          </motion.div>

          {/* Internship Item */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative pl-8 sm:pl-32 py-6 group"
          >
            <div className="font-medium text-primary mb-1 sm:mb-0 sm:absolute sm:left-0 sm:top-8 sm:w-28 text-sm">
              <span className="flex items-center text-muted-foreground mb-1"><Calendar className="w-3 h-3 mr-1"/> May 2024 - <br /> Nov 2025</span>
            </div>
            <div className="flex flex-col items-center absolute left-0 sm:left-28 top-8 bottom-0 -translate-x-1/2">
              <div className="w-3 h-3 bg-muted-foreground rounded-full z-10 ring-4 ring-background group-hover:bg-primary group-hover:scale-125 transition-all"></div>
              <div className="w-0.5 h-full bg-border group-hover:bg-primary/50 transition-colors"></div>
            </div>
            
            <div className="bg-muted/30 rounded-2xl p-6 border border-border mt-2 shadow-sm hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-primary/10 p-2 rounded-lg"><Briefcase className="w-5 h-5 text-primary" /></div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Full Stack Developer Intern</h3>
                  <h4 className="text-sm font-medium text-muted-foreground">Talrop, Steyp</h4>
                </div>
              </div>
              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                Gained practical experience in full-stack web development. Built responsive frontend interfaces, implemented robust backend APIs, and participated in agile development to deliver user-centric solutions.
              </p>
            </div>
          </motion.div>

          {/* Education Item */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative pl-8 sm:pl-32 py-6 group"
          >
            <div className="font-medium text-primary mb-1 sm:mb-0 sm:absolute sm:left-0 sm:top-8 sm:w-28 text-sm">
              <span className="flex items-center text-muted-foreground mb-1"><Calendar className="w-3 h-3 mr-1"/> Graduation - 2021-24</span>
            </div>
            <div className="flex flex-col items-center absolute left-0 sm:left-28 top-8 bottom-0 -translate-x-1/2">
              <div className="w-3 h-3 bg-muted-foreground rounded-full z-10 ring-4 ring-background group-hover:bg-primary group-hover:scale-125 transition-all"></div>
            </div>
            
            <div className="bg-background rounded-2xl p-6 border border-border mt-2">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-muted p-2 rounded-lg"><GraduationCap className="w-5 h-5 text-muted-foreground" /></div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">BA in Communicative English</h3>
                  <h4 className="text-sm font-medium text-muted-foreground">Iqbal College, Peringammala</h4>
                </div>
              </div>
              <p className="text-muted-foreground mt-4 text-sm leading-relaxed">
                Developed strong written and verbal communication skills. These skills enable me to write clear code documentation, collaborate effortlessly with global remote teams, and deeply understand user requirements to build human-centric digital experiences.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
