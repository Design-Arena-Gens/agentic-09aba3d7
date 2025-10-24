'use client';

import { motion } from 'framer-motion';
import { Users, Target, Award, Zap, Heart, Shield } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Mission Driven',
      description: 'Empowering businesses with innovative web solutions that drive growth and success.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering high-quality, cutting-edge solutions that exceed expectations.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Staying ahead with the latest technologies and best practices in web development.'
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our priority. We build lasting relationships through exceptional service.'
    },
    {
      icon: Shield,
      title: 'Reliability',
      description: 'Dependable solutions with robust security and 24/7 support for peace of mind.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with clients to understand and achieve their unique goals.'
    }
  ];

  const team = [
    {
      name: 'Expert Developers',
      role: 'Full Stack Development',
      description: 'Skilled in Python, Django, MERN stack, and modern web technologies.'
    },
    {
      name: 'UI/UX Designers',
      role: 'Design Excellence',
      description: 'Creating beautiful, intuitive interfaces that users love.'
    },
    {
      name: 'SEO Specialists',
      role: 'Digital Marketing',
      description: 'Optimizing your online presence for maximum visibility and growth.'
    },
    {
      name: 'Project Managers',
      role: 'Delivery Excellence',
      description: 'Ensuring timely delivery and seamless communication throughout.'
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
              About Divinoft Developers
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Your trusted partner for complete web development solutions in Salem, Tamil Nadu
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <motion.div
              className="relative p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-6">Who We Are</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  Divinoft Developers is a leading web development company based in Salem, Tamil Nadu, specializing in comprehensive A-Z web solutions. We are a team of passionate developers, designers, and digital strategists dedicated to transforming your digital vision into reality.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  With expertise in Python, Django, and the MERN stack (MongoDB, Express.js, React, Node.js), we deliver robust, scalable, and innovative web applications that drive business growth across India.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="relative p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold text-white mb-6">What We Do</h2>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  We offer end-to-end web development services including full stack development, design to code conversion, web hosting, website redesign and redevelopment, and comprehensive SEO services.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Our holistic approach ensures that every aspect of your web presence is optimized for performance, user experience, and search engine visibility, helping you reach customers across India and beyond.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-400">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {values.map((value, index) => (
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
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  
                  <div className="relative z-10">
                    <motion.div
                      className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <h3 className="text-2xl font-bold text-white mb-4">
                      {value.title}
                    </h3>

                    <p className="text-gray-400">
                      {value.description}
                    </p>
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
              Our Expert Team
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Talented professionals dedicated to your success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="relative p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 text-center"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  
                  <div className="relative z-10">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Users className="w-10 h-10 text-white" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                      {member.name}
                    </h3>

                    <p className="text-purple-400 font-semibold mb-3">
                      {member.role}
                    </p>

                    <p className="text-gray-400 text-sm">
                      {member.description}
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
                Ready to Work Together?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Let's discuss how we can help transform your digital presence
              </p>
              <motion.a
                href="/contact"
                className="inline-block px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-semibold text-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
