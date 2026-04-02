"use client";
import { motion } from "framer-motion";

const primarySkills = [
  { name: "HTML5", level: "95%" },
  { name: "CSS3", level: "95%" },
  { name: "JavaScript (ES6+)", level: "90%" },
  { name: "React.js", level: "90%" },
  { name: "Next.js", level: "85%" },
  { name: "Tailwind CSS", level: "95%" },
];

const backendSkills = ["Python", "Django", "REST APIs", "Git/GitHub", "Responsive Design", "Figma to Code"];

export function Skills() {
  return (
    <section id="skills" className="w-full py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Technical Expertise</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            My core strength lies in building polished, scalable, and responsive frontend applications using the modern JavaScript ecosystem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Frontend Arsenal</h3>
            {primarySkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-foreground">{skill.name}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.level }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    className="bg-primary h-2.5 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Additional Knowledge</h3>
            <div className="flex flex-wrap gap-3">
              {backendSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="px-5 py-3 rounded-xl bg-background border border-border text-muted-foreground font-medium shadow-sm hover:border-primary hover:text-primary transition-colors"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-10 p-6 rounded-2xl bg-primary/5 border border-primary/20 backdrop-blur-sm"
            >
              <h4 className="font-medium text-foreground mb-2">Why focus on Frontend?</h4>
              <p className="text-sm text-muted-foreground">
                While I have foundational knowledge in backend development through my Talrop internship, I chose to specialize in the frontend because I am obsessed with visual perfection and the intersection of code and user experience.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
