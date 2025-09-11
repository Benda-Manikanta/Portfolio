import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Calendar, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-[#111827] border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <motion.div
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              MANIKANTA BENDA
            </motion.div>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
              Building revenue engines through data, design thinking, and end-to-end execution.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              {[
                { name: 'Work', href: '/work' },
                { name: 'Experience', href: '/experience' },
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact' },
              ].map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Get in Touch</h3>
            <div className="flex flex-col space-y-3">
              <motion.a
                href="mailto:bendamanikanta@yahoo.com"
                className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <Mail size={18} />
                <span>bendamanikanta@yahoo.com</span>
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/manikanta0320/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <Linkedin size={18} />
                <span>Connect on LinkedIn</span>
                <ExternalLink size={14} />
              </motion.a>
              <motion.a
                href="https://calendly.com/bendamanikanta07/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                whileHover={{ x: 5 }}
              >
                <Calendar size={18} />
                <span>Schedule a Call</span>
                <ExternalLink size={14} />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {currentYear} Manikanta Benda. All rights reserved.
          </p>
          <Link
            to="/privacy"
            className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;