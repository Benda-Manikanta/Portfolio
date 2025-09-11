import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  TrendingUp, 
  Users, 
  Award, 
  Brain, 
  Database,
  BarChart3,
  Handshake,
  Linkedin,
  Mail,
  Calendar
} from 'lucide-react';
import Button from '../components/UI/Button';

const About: React.FC = () => {
  const skills = [
    {
      category: 'Core Competencies',
      icon: <Target className="w-6 h-6" />,
      items: [
        'Revenue Engine Development',
        'Vendor Network Expansion',
        'Pipeline Optimization',
        'Strategic Rate Negotiation',
        'End-to-End Sales Cycles',
        'Client Relationship Management'
      ]
    },
    {
      category: 'Technical Skills',
      icon: <Database className="w-6 h-6" />,
      items: [
        'LinkedIn Recruiter & Sales Navigator',
        'ATS Integration & Management',
        'CRM Systems (Salesforce)',
        'Excel Advanced Analytics',
        'Power BI Data Visualization',
        'Talent Insights & Market Analysis'
      ]
    },
    {
      category: 'Operational Excellence',
      icon: <BarChart3 className="w-6 h-6" />,
      items: [
        'Process Design & Documentation',
        'KPI Development & Tracking',
        'Quality Assurance Systems',
        'Workflow Optimization',
        'Performance Analytics',
        'Scalable System Architecture'
      ]
    },
    {
      category: 'Business Development',
      icon: <Handshake className="w-6 h-6" />,
      items: [
        'Partnership Development',
        'Market Expansion Strategy',
        'Contract Negotiation',
        'Stakeholder Management',
        'Competitive Analysis',
        'Growth Strategy Execution'
      ]
    }
  ];

  const tools = [
    { name: 'LinkedIn Recruiter', category: 'Sourcing' },
    { name: 'Salesforce CRM', category: 'Sales' },
    { name: 'Microsoft Excel', category: 'Analytics' },
    { name: 'Power BI', category: 'Visualization' },
    { name: 'ATS Systems', category: 'Management' },
    { name: 'Talent Insights', category: 'Research' },
    { name: 'State Portals', category: 'Compliance' },
    { name: 'Google Workspace', category: 'Productivity' }
  ];

  const values = [
    {
      title: 'Data-Driven Decisions',
      description: 'Every strategy is backed by comprehensive market analysis and performance metrics.',
      icon: <Brain className="w-8 h-8 text-blue-600" />
    },
    {
      title: 'End-to-End Excellence',
      description: 'From initial lead generation to final placement, I optimize every step of the process.',
      icon: <TrendingUp className="w-8 h-8 text-green-600" />
    },
    {
      title: 'Partnership Focus',
      description: 'Building long-term, win-win relationships that create sustainable growth for all parties.',
      icon: <Users className="w-8 h-8 text-purple-600" />
    },
    {
      title: 'Continuous Improvement',
      description: 'Constantly refining processes and strategies based on results and market feedback.',
      icon: <Award className="w-8 h-8 text-orange-600" />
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  About Me
                </h1>
                <div className="text-2xl font-semibold text-blue-600 dark:text-blue-400 mb-4">
                  Manikanta Benda
                </div>
                <div className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  BDR / Talent & Growth Specialist
                </div>
              </div>

              <div className="prose prose-lg text-gray-600 dark:text-gray-400">
                <p>
                  I operate at the intersection of GTM and talent operations—designing scalable 
                  pipelines, negotiating win-win rates, and using data to match supply and demand 
                  in real time. My playbook blends product thinking, service design, and rigorous reporting.
                </p>
                
                <p>
                  With a Computer Science background from Osmania University and hands-on experience 
                  across multiple organizations, I've developed a systematic approach to revenue 
                  acceleration that consistently delivers measurable results.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  href="mailto:bendamanikanta@yahoo.com"
                  variant="primary"
                  size="lg"
                  className="flex items-center"
                >
                  <Mail size={20} className="mr-2" />
                  Get in Touch
                </Button>
                <Button
                  href="https://www.linkedin.com/in/manikanta0320/"
                  variant="outline"
                  size="lg"
                  external
                  className="flex items-center"
                >
                  <Linkedin size={20} className="mr-2" />
                  Connect on LinkedIn
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-8 rounded-2xl text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">30%</div>
                    <div className="text-blue-100">Vendor Growth</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">50+</div>
                    <div className="text-blue-100">Successful Hires</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">25%</div>
                    <div className="text-blue-100">Pipeline Optimization</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2">20%</div>
                    <div className="text-blue-100">Retention Increase</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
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
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Comprehensive capabilities across the entire talent acquisition and business development lifecycle
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {skill.category}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {skill.items.map((item, i) => (
                    <motion.li
                      key={i}
                      className="flex items-center space-x-3 text-gray-600 dark:text-gray-400"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: (index * 0.1) + (i * 0.05) }}
                    >
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Technologies */}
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
              Tools & Technology Stack
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Leveraging the right tools to drive efficiency and results
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-lg p-4 text-center hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -2 }}
              >
                <div className="font-medium text-gray-900 dark:text-white mb-1">
                  {tool.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {tool.category}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values & Approach */}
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
              Values & Approach
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              The principles that guide every engagement and project
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -2 }}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-xl">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {value.title}
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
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
              Let's Build Something Great Together
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Ready to optimize your talent pipeline and accelerate growth? 
              Let's discuss how my approach can drive results for your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                href="https://calendly.com/bendamanikanta07/30min"
                variant="secondary"
                size="lg"
                external
                className="bg-white text-blue-600 hover:bg-gray-100 flex items-center"
              >
                <Calendar size={20} className="mr-2" />
                Schedule a Call
              </Button>
              <Button
                href="mailto:bendamanikanta@yahoo.com"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-blue-600 flex items-center"
              >
                <Mail size={20} className="mr-2" />
                Send Email
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;