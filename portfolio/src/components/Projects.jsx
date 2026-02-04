import React from 'react'
import { motion } from 'framer-motion'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Microservices',
      description: 'Scalable e-commerce platform with separate services for auth, products, orders, and payments. Built with Node.js, Express, and MongoDB.',
      tech: ['Node.js', 'MongoDB', 'Redis', 'Docker', 'RabbitMQ'],
      github: 'https://github.com/yourusername/ecommerce',
      live: 'https://demo.example.com',
      features: ['REST API', 'JWT Auth', 'Event-driven architecture', 'Rate limiting']
    },
    {
      title: 'Real-Time Analytics API',
      description: 'High-performance analytics API handling 10K+ requests/second. Processes streaming data with Kafka and stores in PostgreSQL.',
      tech: ['Python', 'FastAPI', 'Kafka', 'PostgreSQL', 'Redis'],
      github: 'https://github.com/yourusername/analytics',
      live: 'https://analytics.example.com',
      features: ['WebSocket streaming', 'Data aggregation', 'Caching layer', 'Load balancing']
    },
    {
      title: 'Social Media GraphQL API',
      description: 'Feature-rich social media backend with GraphQL API, real-time subscriptions, and efficient data fetching.',
      tech: ['Node.js', 'GraphQL', 'PostgreSQL', 'Redis', 'AWS'],
      github: 'https://github.com/yourusername/social',
      live: 'https://social.example.com',
      features: ['GraphQL subscriptions', 'File uploads', 'Notification system', 'Friend recommendations']
    },
    {
      title: 'CI/CD Pipeline Automation',
      description: 'Automated deployment pipeline for microservices with Docker, Kubernetes, and GitHub Actions.',
      tech: ['Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'AWS'],
      github: 'https://github.com/yourusername/cicd',
      live: null,
      features: ['Auto-scaling', 'Zero-downtime deploys', 'Health checks', 'Log aggregation']
    }
  ]

  return (
    <section id="projects" className="min-h-screen bg-gradient-to-b from-gray-900 to-dark py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-center">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            Backend systems and APIs built with performance, scalability, and clean architecture in mind
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700 hover:border-primary transition-all duration-300 group"
              >
                {/* Project Header */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center overflow-hidden">
                  <motion.div
                    className="text-6xl"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    🚀
                  </motion.div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-primary text-dark px-6 py-2 rounded-lg font-semibold hover:bg-primary/80"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      GitHub
                    </motion.a>
                    {project.live && (
                      <motion.a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-secondary text-white px-6 py-2 rounded-lg font-semibold hover:bg-secondary/80"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-primary">{project.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                  {/* Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature) => (
                        <span key={feature} className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-lg border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-gray-400 mb-6">Want to see more of my work?</p>
            <motion.a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold border-2 border-gray-700 hover:border-primary transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Visit My GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
