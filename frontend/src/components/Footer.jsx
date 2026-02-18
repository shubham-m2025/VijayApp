import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Instagram, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-coral-600 flex items-center justify-center">
                <Youtube className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Talk With Vijay</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 max-w-md">
              Real public opinions, real questions. हम लाते हैं आम लोगों की असली बातें, 
              बिना किसी filter के। Join us on this journey of understanding society better.
            </p>
            <div className="flex gap-4">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:talkwithvijay@example.com"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors duration-300"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-orange-500 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/videos" className="hover:text-orange-500 transition-colors duration-200">
                  Videos
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-orange-500 transition-colors duration-200">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-orange-500 transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Engage */}
          <div>
            <h3 className="text-white font-semibold mb-4">Engage</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/submit-opinion" className="hover:text-orange-500 transition-colors duration-200">
                  Submit Your Opinion
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-orange-500 transition-colors duration-200">
                  Support Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-orange-500 fill-orange-500" /> by Talk With Vijay Team © {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
