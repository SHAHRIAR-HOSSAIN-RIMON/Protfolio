import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', level: 95 },
        { name: 'Python', level: 90 },
        { name: 'Java', level: 85 },
        { name: 'Go', level: 80 },
      ]
    },
    {
      title: 'Databases',
      skills: [
        { name: 'PostgreSQL', level: 95 },
        { name: 'MongoDB', level: 90 },
        { name: 'Redis', level: 85 },
        { name: 'MySQL', level: 90 },
      ]
    },
    {
      title: 'DevOps & Cloud',
      skills: [
        { name: 'Docker', level: 90 },
        { name: 'Kubernetes', level: 80 },
        { name: 'AWS', level: 85 },
        { name: 'CI/CD', level: 90 },
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'React', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'Next.js', level: 80 },
        { name: 'Tailwind', level: 85 },
      ]
    }
  ]

  const tools = [
    'Express.js', 'FastAPI', 'GraphQL', 'REST API', 
    'Microservices', 'WebSockets', 'RabbitMQ', 'Kafka',
    'Git', 'Jest', 'Postman', 'Linux'
  ]

  return (
    <section id="skills" className="min-h-screen bg-dark py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-center">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            A comprehensive toolkit for building robust, scalable backend systems
          </p>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700"
              >
                <h3 className="text-2xl font-bold mb-6 text-primary">{category.title}</h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-primary to-secondary h-full rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools & Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-3xl font-bold mb-8">Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="bg-gradient-to-br from-gray-800 to-gray-900 px-6 py-3 rounded-lg border border-gray-700 hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="text-gray-300">{tool}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
