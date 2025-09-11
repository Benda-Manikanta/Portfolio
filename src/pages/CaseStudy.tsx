import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Award, ExternalLink } from 'lucide-react';
import Button from '../components/UI/Button';

const CaseStudy: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // Mock data for case studies
  const caseStudies = {
    'intuites-bench-sales': {
      title: 'Bench Sales & Revenue Growth Initiative',
      company: 'Intuites',
      timeframe: 'Jan 2022 – Feb 2023',
      role: 'Business Development Representative',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keyMetric: '30% Vendor Network Growth',
      overview: 'Accelerated revenue generation through strategic vendor network expansion and full-cycle sales optimization, resulting in secured contracts across multiple states.',
      problem: 'Limited vendor network was constraining growth potential and placement speed. The existing process lacked systematic approach to rate negotiation and client coordination.',
      insight: 'Market analysis revealed untapped opportunities in Michigan, Arkansas, and Virginia markets with specific focus on bench sales optimization.',
      strategy: [
        'Systematic vendor network expansion targeting Tier-1 partners',
        'Implementation of end-to-end sales cycle optimization',
        'Strategic rate negotiation framework development',
        'Enhanced client coordination and relationship management'
      ],
      execution: [
        'Lead Generation: Identified and qualified 200+ potential vendor partners',
        'Rate Negotiation: Developed competitive pricing strategies for different markets',
        'Client Coordination: Streamlined communication and placement processes',
        'Contract Management: Secured multi-state agreements with improved terms'
      ],
      results: [
        'Vendor Network expanded by 30% within 12 months',
        'Successfully secured state contracts in Michigan, Arkansas, and Virginia',
        'Implemented full-cycle process from lead generation to placement',
        'Improved placement speed and client satisfaction rates'
      ],
      tools: ['LinkedIn Recruiter', 'Salesforce CRM', 'Excel Analytics', 'State Portal Systems'],
      artifacts: [
        {
          title: 'Vendor Growth Chart',
          image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'Month-over-month vendor network expansion metrics'
        },
        {
          title: 'State Contract Badges',
          image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'Visualization of secured state-level partnerships'
        }
      ],
      learnings: [
        'Strategic vendor partnerships require consistent relationship building and value demonstration',
        'State-specific requirements demand tailored approaches and local market understanding',
        'End-to-end process optimization significantly improves both speed and quality of placements'
      ]
    },
    'prasquare-pipeline': {
      title: 'Scalable Recruitment Pipeline',
      company: 'Prasquare',
      timeframe: 'Mar 2023 – Feb 2024',
      role: 'Business Development Representative',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
      keyMetric: '50+ Hires in 6 Months',
      overview: 'Built comprehensive recruitment pipeline integrating ATS systems, LinkedIn Recruiter, and custom sourcing strategies to achieve 50+ successful placements with improved efficiency.',
      problem: 'Existing recruitment process was fragmented and time-consuming, resulting in missed opportunities and extended time-to-hire cycles affecting client satisfaction.',
      insight: 'Integration of multiple sourcing channels with systematic tracking could dramatically improve both quantity and quality of placements while reducing time-to-hire.',
      strategy: [
        'ATS integration for centralized candidate management',
        'LinkedIn Recruiter optimization for targeted sourcing',
        'Custom sourcing methodology development',
        'Diversity and inclusion focus in recruitment pipeline'
      ],
      execution: [
        'System Integration: Connected ATS with LinkedIn Recruiter and custom databases',
        'Process Documentation: Created standardized workflows for consistent execution',
        'Quality Metrics: Implemented tracking for diversity, retention, and satisfaction',
        'Vendor Expansion: Grew Tier-1 vendor partnerships for broader market reach'
      ],
      results: [
        'Achieved 50+ successful hires within 6-month period',
        'Reduced time-to-hire by 30% through process optimization',
        'Improved candidate experience and diversity metrics',
        'Increased client retention by 20% through better placements'
      ],
      tools: ['ATS Systems', 'LinkedIn Recruiter', 'Talent Insights', 'Custom Databases'],
      artifacts: [
        {
          title: 'Pipeline Kanban Board',
          image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'Visual representation of recruitment pipeline stages and metrics'
        },
        {
          title: 'Retention Analysis Dashboard',
          image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
          description: 'Client retention and satisfaction improvement tracking'
        }
      ],
      learnings: [
        'Integrated systems approach significantly improves both efficiency and candidate experience',
        'Diversity-focused recruitment strategies enhance long-term placement success',
        'Systematic tracking and optimization lead to sustained performance improvements'
      ]
    }
  };

  const currentStudy = caseStudies[slug as keyof typeof caseStudies];

  if (!currentStudy) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Case Study Not Found
          </h1>
          <Link to="/work" className="text-blue-600 hover:text-blue-700">
            Back to Work
          </Link>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="pt-16 lg:pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Back Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/work"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Work
          </Link>
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-gray-50 to-white dark:from-[#111827] dark:to-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <span className="text-blue-600 dark:text-blue-400 font-semibold">
                  {currentStudy.company}
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mt-2">
                  {currentStudy.title}
                </h1>
              </div>
              
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {currentStudy.keyMetric}
              </div>

              <p className="text-xl text-gray-600 dark:text-gray-400">
                {currentStudy.overview}
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2" />
                  {currentStudy.timeframe}
                </div>
                <div className="flex items-center">
                  <User size={16} className="mr-2" />
                  {currentStudy.role}
                </div>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <img
                src={currentStudy.image}
                alt={currentStudy.title}
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Problem */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Problem & Context
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {currentStudy.problem}
              </p>
            </motion.section>

            {/* Insight */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Key Insight
              </h2>
              <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                  {currentStudy.insight}
                </p>
              </div>
            </motion.section>

            {/* Strategy */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Strategy
              </h2>
              <ul className="space-y-4">
                {currentStudy.strategy.map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-start space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold mt-0.5">
                      {index + 1}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 flex-1">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </motion.section>

            {/* Execution */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Execution
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {currentStudy.execution.map((item, index) => (
                  <motion.div
                    key={index}
                    className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-lg p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <p className="text-gray-700 dark:text-gray-300">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Results */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Results & Impact
              </h2>
              <div className="space-y-4">
                {currentStudy.results.map((result, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Award className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <p className="text-gray-700 dark:text-gray-300">{result}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Learnings */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Key Learnings
              </h2>
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6">
                <ul className="space-y-3">
                  {currentStudy.learnings.map((learning, index) => (
                    <li key={index} className="text-gray-700 dark:text-gray-300 italic">
                      "{learning}"
                    </li>
                  ))}
                </ul>
              </div>
            </motion.section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Project Stats */}
            <motion.div
              className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sticky top-24"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Project Details
              </h3>
              
              <div className="space-y-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Company</dt>
                  <dd className="text-sm text-gray-900 dark:text-white">{currentStudy.company}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Timeline</dt>
                  <dd className="text-sm text-gray-900 dark:text-white">{currentStudy.timeframe}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</dt>
                  <dd className="text-sm text-gray-900 dark:text-white">{currentStudy.role}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Tools Used</dt>
                  <dd className="flex flex-wrap gap-2">
                    {currentStudy.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded-md"
                      >
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <Button
                  href="https://calendly.com/bendamanikanta07/30min"
                  variant="primary"
                  size="sm"
                  external
                  className="w-full"
                >
                  Discuss This Project
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CaseStudy;