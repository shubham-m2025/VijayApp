import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Youtube } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/videos', label: 'Videos' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/submit-opinion', label: 'Submit Opinion' },
    { path: '/support', label: 'Support' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-coral-600 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
              <Youtube className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-600 to-coral-600 bg-clip-text text-transparent">
              Talk With Vijay
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-orange-600 relative ${
                  isActive(link.path) ? 'text-orange-600' : 'text-gray-700'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-orange-600" />
                )}
              </Link>
            ))}
          </nav>

          {/* Subscribe Button */}
          <div className="hidden md:block">
            <Button 
              className="bg-gradient-to-r from-orange-500 to-coral-600 hover:from-orange-600 hover:to-coral-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.open('https://youtube.com', '_blank')}
            >
              <Youtube className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t animate-in slide-in-from-top-5 duration-300">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-medium transition-colors hover:text-orange-600 px-2 py-1 ${
                    isActive(link.path) ? 'text-orange-600 bg-orange-50 rounded' : 'text-gray-700'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button 
                className="bg-gradient-to-r from-orange-500 to-coral-600 text-white w-full"
                onClick={() => {
                  window.open('https://youtube.com', '_blank');
                  setMobileMenuOpen(false);
                }}
              >
                <Youtube className="w-4 h-4 mr-2" />
                Subscribe
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
