import React from 'react';
import { motion } from 'framer-motion';

const skills = {
  "Frontend": ["React", "React Native", "Tailwind CSS", "JavaScript (ES6+)", "HTML5/CSS3"],
  "Backend": ["Laravel", "Spring Boot", "Node.js", "Express", "PHP", "Java"],
  "Database": ["MySQL", "PostgreSQL", "SQLite", "SQL"],
  "DevOps & Tools": ["Git", "GitHub", "Docker", "CI/CD", "VS Code", "Postman"]
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-geek-dark relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <span className="text-geek-accent">03.</span> Habilidades Técnicas
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items], index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-geek-gray p-6 rounded-xl border border-gray-800"
              >
                <h3 className="text-xl font-bold mb-6 text-geek-secondary border-b border-gray-800 pb-2">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <span className="text-geek-accent">▹</span>
                      <span className="text-gray-300 font-mono text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
