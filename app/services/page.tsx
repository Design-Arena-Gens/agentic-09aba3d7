'use client';

import { motion } from 'framer-motion';
import { Code, Database, Globe, Palette, Search, Server, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: 'End-to-end web application development using cutting-edge technologies and best practices.',
      features: [
        'Python & Django backend development',
        'MERN stack (MongoDB, Express.js, React, Node.js)',
        'RESTful API design and implementation',
        'Database design and optimization',
        'Real-time features with WebSockets',
        'Microservices architecture',
        'Cloud deployment and scaling',
        'Third-party API integrations'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Palette,
      title: 'Design to Code',
      description: 'Transform your designs into pixel-perfect, responsive, and performant websites.',
      features: [
        'Figma to HTML/CSS/JS conversion',
        'Adobe XD to React/Vue conversion',
        'Responsive design implementation',
        'Cross-browser compatibility',
        'Mobile-first approach',
        'Accessibility standards (WCAG)',
        'Performance optimization',
        'Clean, maintainable code'
      ],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Server,
      title: 'Web Hosting',
      description: 'Reliable, secure, and scalable hosting solutions for your web applications.',
      features: [
        'Cloud hosting (AWS, Azure, GCP)',
        'Dedicated and VPS hosting',
        'SSL certificate installation',
        'Daily automated backups',
        'CDN integration',
        'Load balancing',
        '99.9% uptime guarantee',
        '24/7 monitoring and support'
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Globe,
      title: 'Website Redesign',
      description: 'Modernize your existing website with contemporary design and improved user experience.',
      features: [
        'UI/UX audit and analysis',
        'Modern design implementation',
        'Performance optimization',
        'Mobile responsiveness',
        'Brand consistency',
        'User journey optimization',
        'A/B testing setup',
        'Analytics integration'
      ],
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Database,
      title: 'Redevelopment',
      description: 'Complete website overhaul with latest technologies for better performance and scalability.',
      features: [
        'Legacy system migration',
        'Technology stack upgrade',
        'Code refactoring and optimization',
        'Security enhancement',
        'Database migration',
        'API modernization',
        'Performance tuning',
        'Documentation and training'
      ],
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Search,
      title: 'SEO Services',
      description: 'Comprehensive SEO strategies to boost your online visibility and drive organic traffic.',
      features: [
        'Keyword research and analysis',
        'On-page SEO optimization',
        'Technical SEO audit',
        'Local SEO for Indian market',
        'Content optimization',
        'Link building strategies',
        'Google Analytics setup',
        'Monthly performance reports'
      ],
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery',
      description: 'We understand your business goals, target audience, and project requirements.'
    },
    {
      step: '02',
      title: 'Planning',
      description: 'Create a detailed roadmap with timelines, milestones, and deliverables.'
    },
    {
      step: '03',
      title: 'Design',
      description: 'Craft beautiful, user-centric designs that align with your brand identity.'
    },
    {
      step: '04',
      title: 'Development',
      description: 'Build robust, scalable solutions using best practices and modern technologies.'
    },
    {
      step: '05',
      title: 'Testing',
      description: 'Rigorous quality assurance to ensure flawless functionality across all devices.'
    },
    {
      step: '06',
      title: 'Launch',
      description: 'Deploy your project and provide ongoing support for continued success.'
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
              Our Services
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Comprehensive web development solutions tailored to your business needs
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="relative h-full p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20"
                  whileHover={{ scale: 1.02, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  
                  <div className="relative z-10">
                    <motion.div
                      className={`w-20 h-20 mb-6 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className="w-10 h-10 text-white" />
                    </motion.div>

                    <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-gray-400 mb-6 text-lg">
                      {service.description}
                    </p>

                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-3 text-gray-300"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.05 * i }}
                        >
                          <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Our Process
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A proven methodology to deliver exceptional results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {process.map((item, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="relative p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  
                  <div className="relative z-10">
                    <div className="text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                      {item.step}
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="max-w-4xl mx-auto px-4 text-center">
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

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Let's discuss your project and create something amazing together
              </p>
              <Link href="/contact">
                <motion.button
                  className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold text-xl"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Contact Us Now
                  <ArrowRight className="w-6 h-6" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
