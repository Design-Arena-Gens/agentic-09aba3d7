'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Code, Palette, Globe } from 'lucide-react';

export default function PortfolioPage() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Full Stack Development',
      description: 'A comprehensive e-commerce solution built with MERN stack featuring real-time inventory management, secure payment integration, and advanced analytics.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express.js'],
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Healthcare Management System',
      category: 'Python Django',
      description: 'Enterprise-grade healthcare management platform with patient records, appointment scheduling, and telemedicine capabilities.',
      technologies: ['Python', 'Django', 'PostgreSQL', 'React'],
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Real Estate Portal',
      category: 'Full Stack Development',
      description: 'Modern property listing platform with advanced search filters, virtual tours, and integrated CRM for real estate agents.',
      technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Educational Learning Platform',
      category: 'MERN Stack',
      description: 'Interactive online learning platform with video courses, quizzes, progress tracking, and certification system.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Restaurant Management System',
      category: 'Python Django',
      description: 'Complete restaurant management solution with POS, inventory tracking, table reservations, and online ordering.',
      technologies: ['Django', 'Python', 'PostgreSQL', 'Vue.js'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Financial Dashboard',
      category: 'Full Stack Development',
      description: 'Real-time financial analytics dashboard with data visualization, reporting, and predictive analytics.',
      technologies: ['React', 'Node.js', 'MongoDB', 'D3.js'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 pt-20">
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-purple-500/20 rounded-full"
              animate={{
                x: [Math.random() * 1920, Math.random() * 1920],
                y: [Math.random() * 1080, Math.random() * 1080],
                scale: [1, 2, 1],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{
                duration: Math.random() * 15 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Our Portfolio
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Showcasing our best work and successful projects across various industries
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="relative h-full rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 overflow-hidden"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br opacity-80"
                      style={{
                        backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
                      }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-60`} />
                    </motion.div>
                    
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        {project.category.includes('Django') ? (
                          <Code className="w-10 h-10 text-white" />
                        ) : project.category.includes('Design') ? (
                          <Palette className="w-10 h-10 text-white" />
                        ) : (
                          <Globe className="w-10 h-10 text-white" />
                        )}
                      </motion.div>
                    </div>

                    <div className="absolute top-4 right-4">
                      <motion.div
                        className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold"
                        whileHover={{ scale: 1.05 }}
                      >
                        {project.category}
                      </motion.div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-gray-400 mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-full bg-purple-900/30 border border-purple-500/30 text-purple-300 text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.button
                      className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold group/btn"
                      whileHover={{ x: 5 }}
                    >
                      View Project
                      <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </motion.button>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            className="relative p-12 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/30 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
                  'radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
                ],
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            <div className="relative z-10 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Have a Project in Mind?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's collaborate to bring your vision to life with our expertise and creativity
              </p>
              <motion.a
                href="/contact"
                className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold text-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
