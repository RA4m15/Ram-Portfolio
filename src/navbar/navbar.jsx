import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Linkedin, LogOut, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home', exact: true },
  { to: '/about', label: 'About' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = ({ userName, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (link) => {
    if (link.exact) return location.pathname === link.to;
    return location.pathname.startsWith(link.to);
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-xl">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-sm">RB</span>
          </div>
          <span className="self-center text-xl font-semibold whitespace-nowrap text-white">
            My Portfolio
          </span>
        </Link>

        {/* Right Section — Social + User Greeting + Hamburger */}
        <div className="flex md:order-2 items-center space-x-4">
          {/* User greeting */}
          {userName && (
            <div className="hidden md:flex items-center gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/60 rounded-full border border-gray-700/50">
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-gray-300 text-sm font-medium">
                  Hi, <span className="text-white">{userName}</span>
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onLogout}
                className="p-2 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </motion.button>
            </div>
          )}

          {/* Social links */}
          <div className="hidden md:flex space-x-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-pink-400 transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-400 rounded-lg md:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600 cursor-pointer"
            aria-controls="navbar-sticky"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Open main menu</span>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Nav Links */}
        <AnimatePresence>
          <div
            className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'
              }`}
            id="navbar-sticky"
          >
            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-700 rounded-lg bg-gray-800 md:space-x-6 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 px-3 rounded md:p-0 transition-colors duration-300 ${isActive(link)
                        ? 'text-blue-400 md:text-blue-400'
                        : 'text-gray-300 hover:bg-gray-700 md:hover:bg-transparent md:hover:text-blue-400'
                      }`}
                  >
                    {link.label}
                    {isActive(link) && (
                      <motion.div
                        layoutId="nav-underline"
                        className="hidden md:block h-0.5 bg-blue-400 rounded-full mt-0.5"
                      />
                    )}
                  </Link>
                </li>
              ))}

              {/* Mobile-only: user greeting + logout */}
              {userName && (
                <li className="md:hidden pt-2 mt-2 border-t border-gray-700">
                  <div className="flex items-center justify-between py-2 px-3">
                    <span className="text-gray-400 text-sm">
                      Hi, <span className="text-white font-medium">{userName}</span>
                    </span>
                    <button
                      onClick={onLogout}
                      className="text-red-400 text-sm flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Logout
                    </button>
                  </div>
                </li>
              )}
            </ul>
          </div>
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;