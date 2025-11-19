import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ theme }) => {
  return (
    <footer className={`${theme === 'dark' ? 'bg-gray-950' : 'bg-green-950'} text-gray-300 py-12 mt-16`}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">About Cricket Hub</h4>
            <p className="text-sm leading-relaxed">
              Cricket Hub is your one-stop source for all things cricket. 
              Stay up to date with the latest matches, teams, players, and cricket news from around the world.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/" className="block hover:text-white transition text-sm">Home</Link>
              <Link to="/teams" className="block hover:text-white transition text-sm">Teams</Link>
              <Link to="/fixtures" className="block hover:text-white transition text-sm">Fixtures</Link>
              <Link to="/players" className="block hover:text-white transition text-sm">Players</Link>
              <Link to="/gallery" className="block hover:text-white transition text-sm">Gallery</Link>
              <Link to="/contact" className="block hover:text-white transition text-sm">Contact</Link>
            </div>
          </div>

          {/* Social Media Section */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Follow Us</h4>
            <div className="flex gap-4 text-2xl">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition transform hover:scale-110"
                aria-label="Twitter"
              >
                🐦
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition transform hover:scale-110"
                aria-label="Facebook"
              >
                📘
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition transform hover:scale-110"
                aria-label="Instagram"
              >
                📸
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition transform hover:scale-110"
                aria-label="YouTube"
              >
                📺
              </a>
            </div>
            <p className="text-sm mt-4">
              Get the latest cricket updates on your favorite social media platforms.
            </p>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="text-center border-t border-gray-700 pt-8">
          <p className="text-sm">
            © {new Date().getFullYear()} Cricket Hub. All rights reserved.
          </p>
          <p className="text-xs mt-2 text-gray-400">
            Designed & Developed with ❤️ for Cricket Fans
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;