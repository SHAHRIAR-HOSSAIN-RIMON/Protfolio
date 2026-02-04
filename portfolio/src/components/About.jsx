import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <section id="about" className="min-h-screen bg-gradient-to-b from-dark to-gray-900 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-8 text-center">
            About <span className="text-primary">Me</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
            {/* Left side - Image/Animation placeholder */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center">
                <div className="text-8xl">👨‍💻</div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-primary rounded-lg -z-10"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-secondary rounded-lg -z-10"></div>
            </motion.div>

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate Full Stack Developer with a strong focus on backend development. 
                I specialize in building scalable, efficient, and secure server-side applications 
                that power modern web experiences.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                With expertise in API design, database architecture, and microservices, I turn 
                complex business requirements into elegant technical solutions. I believe in writing 
                clean, maintainable code that stands the test of time.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                  <h3 className="text-3xl font-bold text-primary mb-2">5+</h3>
                  <p className="text-gray-400">Years Experience</p>
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                  <h3 className="text-3xl font-bold text-primary mb-2">50+</h3>
                  <p className="text-gray-400">Projects Completed</p>
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                  <h3 className="text-3xl font-bold text-primary mb-2">30+</h3>
                  <p className="text-gray-400">APIs Designed</p>
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                  <h3 className="text-3xl font-bold text-primary mb-2">99%</h3>
                  <p className="text-gray-400">Uptime</p>
                </div>
              </div>

              <motion.a
                href="/resume.pdf"
                target="_blank"
                className="inline-block bg-primary text-dark px-8 py-3 rounded-lg font-semibold mt-6 hover:bg-primary/80 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Download Resume
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
