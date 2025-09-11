import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Target, Award } from 'lucide-react';
import Button from '../components/UI/Button';
import AnimatedCounter from '../components/UI/AnimatedCounter';

const Home: React.FC = () => {
  const kpis = [
    { value: 30, suffix: '%', label: 'Vendor Growth' },
    { value: 50, suffix: '+', label: 'Hires / 6 mo' },
    { value: 30, suffix: '%', label: 'Time-to-Hire Reduction', prefix: '-' },
    { value: 25, suffix: '%', label: 'Throughput Increase', prefix: '+' },
    { value: 20, suffix: '%', label: 'Retention Boost', prefix: '+' },
  ];

  const highlights = [
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
      metric: '30%',
      title: 'Vendor Network Expansion',
      description: 'Accelerated revenue through strategic vendor partnerships',
      link: '/work/intuites-bench-sales'
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      metric: '50+',
      title: 'Successful Placements',
      description: 'Built scalable recruitment pipeline with 30% faster hiring',
      link: '/work/prasquare-pipeline'
    },
    {
      icon: <Target className="w-8 h-8 text-purple-600" />,
      metric: '25%',
      title: 'Pipeline Optimization',
      description: 'Data-driven talent placement with expanded partnerships',
      link: '/work/screative-optimization'
    }
  ];

  const projects = [
    {
      title: 'Bench Sales & Revenue Growth',
      company: 'Intuites',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: '30% Vendor Growth • Michigan, Arkansas, Virginia',
      slug: 'intuites-bench-sales'
    },
    {
      title: 'Scalable Recruitment Pipeline',
      company: 'Prasquare',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: '50+ Hires • 30% Faster TTH • 20% Retention',
      slug: 'prasquare-pipeline'
    },
    {
      title: 'Talent Pipeline Optimization',
      company: 'SCreative Solutions',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: '25% Throughput • Tier-1 Partnerships',
      slug: 'screative-optimization'
    }
  ];

  return (
    <motion.div
      className="pt-16 lg:pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-[#0B0F19] dark:via-[#0B0F19]/50 dark:to-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-4">
                <motion.h1 
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <span className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 dark:from-white dark:via-blue-100 dark:to-purple-100 bg-clip-text text-transparent">
                    Building revenue engines
                  </span>
                  <br />
                  <span className="text-gray-700 dark:text-gray-300">
                    through data, design thinking, and end-to-end execution.
                  </span>
                </motion.h1>
                
                <motion.p 
                  className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  I expand Tier-1 vendor ecosystems, compress time-to-hire, and turn benched talent into billable impact.
                </motion.p>
              </div>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <Button
                  href="https://calendly.com/bendamanikanta07/30min"
                  variant="primary"
                  size="lg"
                  external
                  className="group"
                >
                  Book a 30-min Call
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  href="mailto:bendamanikanta@yahoo.com"
                  variant="outline"
                  size="lg"
                >
                  Email Me
                </Button>
              </motion.div>
            </motion.div>

            {/* KPI Mosaic */}
            <motion.div
              className="grid grid-cols-2 lg:grid-cols-3 gap-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {kpis.map((kpi, index) => (
                <motion.div
                  key={kpi.label}
                  className="bg-white/60 dark:bg-white/5 backdrop-blur-sm border border-white/20 dark:border-white/10 rounded-2xl p-6 text-center hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 + (index * 0.1) }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="text-2xl lg:text-3xl font-bold text-blue-600 dark:text-blue-400">
                    <AnimatedCounter
                      value={kpi.value}
                      suffix={kpi.suffix}
                      prefix={kpi.prefix}
                    />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{kpi.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-gray-50/50 dark:bg-[#111827]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Impact Highlights
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Key outcomes from recent engagements
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                className="group bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300 cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl group-hover:scale-110 transition-transform">
                    {highlight.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">
                    {highlight.metric}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {highlight.description}
                </p>
                <motion.div
                  className="text-blue-600 dark:text-blue-400 font-medium flex items-center"
                  whileHover={{ x: 5 }}
                >
                  View case study
                  <ArrowRight size={16} className="ml-2" />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Carousel */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              End-to-end solutions that drive measurable growth
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                className="group bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      {project.company}
                    </span>
                    <Award size={16} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {project.metrics}
                  </p>
                  <motion.div
                    className="text-blue-600 dark:text-blue-400 font-medium flex items-center"
                    whileHover={{ x: 5 }}
                  >
                    View case study
                    <ArrowRight size={16} className="ml-2" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to accelerate your growth?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how I can help expand your vendor ecosystem and optimize your talent pipeline.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                href="https://calendly.com/bendamanikanta07/30min"
                variant="secondary"
                size="lg"
                external
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Schedule a Call
              </Button>
              <Button
                href="mailto:bendamanikanta@yahoo.com"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-600"
              >
                Send Email
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;