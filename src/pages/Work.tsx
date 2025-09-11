import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter, TrendingUp, Users, Target } from 'lucide-react';

const Work: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Bench Sales', 'Vendor Ops', 'Recruiting Ops', 'Analytics'];

  const projects = [
    {
      id: 1,
      title: 'Bench Sales & Revenue Growth Initiative',
      company: 'Intuites',
      category: 'Bench Sales',
      timeframe: 'Jan 2022 – Feb 2023',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: ['30% Vendor Growth', 'Multi-State Contracts', '3 States Secured'],
      description: 'Accelerated revenue through strategic vendor network expansion and full-cycle sales optimization.',
      slug: 'intuites-bench-sales',
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      id: 2,
      title: 'Scalable Recruitment Pipeline',
      company: 'Prasquare',
      category: 'Recruiting Ops',
      timeframe: 'Mar 2023 – Feb 2024',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: ['50+ Hires / 6 mo', '30% Faster TTH', '20% Retention'],
      description: 'Built comprehensive recruitment pipeline with ATS integration and custom sourcing strategies.',
      slug: 'prasquare-pipeline',
      icon: <Users className="w-6 h-6" />
    },
    {
      id: 3,
      title: 'Talent Pipeline Optimization',
      company: 'SCreative Software Solutions',
      category: 'Analytics',
      timeframe: 'Feb 2024 – Present',
      image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: ['25% Throughput', 'Tier-1 Expansion', '4-Layer System'],
      description: 'Data-driven talent placement optimization with expanded partner ecosystem and advanced analytics.',
      slug: 'screative-optimization',
      icon: <Target className="w-6 h-6" />
    },
    {
      id: 4,
      title: 'Vendor Network Expansion',
      company: 'Multi-Company Initiative',
      category: 'Vendor Ops',
      timeframe: '2022 – Present',
      image: 'https://images.pexels.com/photos/3184299/pexels-photo-3184299.jpeg?auto=compress&cs=tinysrgb&w=800',
      metrics: ['Multi-State', 'Tier-1 Focus', 'Win-Win Rates'],
      description: 'Strategic expansion of vendor partnerships across multiple states with optimized rate negotiations.',
      slug: 'vendor-expansion',
      icon: <Target className="w-6 h-6" />
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <motion.div
      className="pt-16 lg:pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white dark:from-[#111827] dark:to-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Case Studies & Projects
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              End-to-end solutions that drive measurable growth across vendor ecosystems, 
              talent pipelines, and revenue optimization.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-600 dark:hover:border-blue-400'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Filter size={16} className="inline-block mr-2" />
                {filter}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link to={`/work/${project.slug}`}>
                  <motion.article
                    className="group bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-600/10 transition-all duration-300"
                    whileHover={{ y: -5 }}
                  >
                    {/* Image */}
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                            {project.icon}
                          </div>
                          <div>
                            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                              {project.company}
                            </span>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              {project.timeframe}
                            </div>
                          </div>
                        </div>
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs font-medium rounded-full">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Metrics */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-xs font-medium rounded-full"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>

                      <motion.div
                        className="text-blue-600 dark:text-blue-400 font-medium flex items-center"
                        whileHover={{ x: 5 }}
                      >
                        View case study
                        <ArrowRight size={16} className="ml-2" />
                      </motion.div>
                    </div>
                  </motion.article>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Work;