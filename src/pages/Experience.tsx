import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, TrendingUp, Award, ExternalLink } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      id: 1,
      company: 'SCreative Software Solutions',
      role: 'Business Development Representative',
      period: 'Feb 2024 – Present',
      location: 'Remote',
      current: true,
      description: 'Leading talent placement pipeline optimization with data-driven approach and expanded partner ecosystem.',
      achievements: [
        'Increased placement throughput by 25% through systematic optimization',
        'Expanded Tier-1 vendor partnerships across multiple markets',
        'Implemented 4-layer operational system for enhanced efficiency',
        'Developed comprehensive analytics and reporting framework'
      ],
      technologies: ['Excel Analytics', 'LinkedIn Recruiter', 'ATS Systems', 'Power BI'],
      metrics: ['25% Throughput Increase', 'Tier-1 Partnership Growth', '4-Layer System Implementation']
    },
    {
      id: 2,
      company: 'Prasquare',
      role: 'Business Development Representative',
      period: 'Mar 2023 – Feb 2024',
      location: 'Remote',
      current: false,
      description: 'Built scalable recruitment pipeline integrating multiple sourcing channels and optimization strategies.',
      achievements: [
        'Successfully placed 50+ candidates within 6-month period',
        'Reduced time-to-hire by 30% through process optimization',
        'Improved candidate diversity and retention metrics',
        'Increased client retention rate by 20% through better placements'
      ],
      technologies: ['ATS Integration', 'LinkedIn Recruiter', 'Talent Insights', 'CRM Systems'],
      metrics: ['50+ Placements', '30% TTH Reduction', '20% Retention Increase']
    },
    {
      id: 3,
      company: 'Intuites',
      role: 'Business Development Representative',
      period: 'Jan 2022 – Feb 2023',
      location: 'Remote',
      current: false,
      description: 'Accelerated revenue growth through strategic vendor network expansion and full-cycle sales optimization.',
      achievements: [
        'Expanded vendor network by 30% within first year',
        'Secured state contracts in Michigan, Arkansas, and Virginia',
        'Implemented end-to-end sales cycle from lead generation to placement',
        'Developed strategic rate negotiation framework'
      ],
      technologies: ['Salesforce CRM', 'LinkedIn Sales Navigator', 'State Portal Systems', 'Excel'],
      metrics: ['30% Vendor Growth', 'Multi-State Contracts', 'Full-Cycle Implementation']
    }
  ];

  const certifications = [
    {
      title: 'Excel with LinkedIn Recruiter & Talent Insights',
      issuer: 'LinkedIn',
      date: '2023',
      credentialId: 'LI-001',
      verified: true
    },
    {
      title: 'Operations Job Simulation',
      issuer: 'Goldman Sachs',
      date: '2023',
      credentialId: 'GS-002',
      verified: true
    },
    {
      title: 'Excel with LinkedIn Recruiter Assessment',
      issuer: 'LinkedIn',
      date: '2023',
      credentialId: 'LI-003',
      verified: true
    },
    {
      title: 'Branding & Design',
      issuer: 'Sydney Romantics',
      date: '2022',
      credentialId: 'SR-004',
      verified: true
    },
    {
      title: 'Data Visualisation',
      issuer: 'Tata Group',
      date: '2022',
      credentialId: 'TG-005',
      verified: true
    },
    {
      title: 'Analyzing & Visualizing Data with Microsoft Power BI',
      issuer: 'PwC',
      date: '2022',
      credentialId: 'PWC-006',
      verified: true
    },
    {
      title: 'Developer Virtual Experience Program',
      issuer: 'Accenture',
      date: '2022',
      credentialId: 'ACN-007',
      verified: true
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
              Professional Experience
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A track record of building revenue engines, optimizing talent pipelines, 
              and delivering measurable growth across multiple organizations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className="relative flex items-start"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                >
                  {/* Timeline node */}
                  <div className={`absolute left-6 w-4 h-4 rounded-full border-4 ${
                    exp.current 
                      ? 'bg-blue-600 border-blue-200 dark:border-blue-400' 
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600'
                  }`}></div>

                  {/* Content card */}
                  <div className="ml-20 w-full">
                    <motion.div
                      className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                      whileHover={{ y: -2 }}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                              {exp.role}
                            </h3>
                            {exp.current && (
                              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm font-medium rounded-full">
                                Current
                              </span>
                            )}
                          </div>
                          
                          <div className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">
                            {exp.company}
                          </div>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-gray-500 dark:text-gray-400">
                            <div className="flex items-center">
                              <Calendar size={16} className="mr-2" />
                              {exp.period}
                            </div>
                            <div className="flex items-center">
                              <MapPin size={16} className="mr-2" />
                              {exp.location}
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 lg:mt-0 lg:ml-6">
                          <div className="flex flex-wrap gap-2">
                            {exp.metrics.map((metric) => (
                              <span
                                key={metric}
                                className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-sm font-medium rounded-full"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 mb-6">
                        {exp.description}
                      </p>

                      {/* Achievements */}
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          Key Achievements
                        </h4>
                        <ul className="space-y-3">
                          {exp.achievements.map((achievement, i) => (
                            <motion.li
                              key={i}
                              className="flex items-start space-x-3"
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: (index * 0.2) + (i * 0.1) }}
                            >
                              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                          Technologies & Tools
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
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
              Education & Certifications
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <motion.div
              className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Education
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    Bachelor of Computer Science
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">Osmania University (OU)</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">2022</p>
                </div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Professional Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                          {cert.title}
                        </h4>
                        {cert.verified && (
                          <Award className="w-4 h-4 text-green-600 dark:text-green-400" />
                        )}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Experience;