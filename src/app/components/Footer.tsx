import { Link } from "react-router";
import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-sky-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Logo className="w-12 h-12" />
              <div>
                <h3 className="text-xl">Phenix Academy</h3>
                <p className="text-xs text-sky-200">Ultimate solution for every problem</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Saswad's leading coaching institute for 10th, 11th, 12th, JEE, NEET, and CET preparation. Trusted by thousands of students.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">Courses</Link></li>
              <li><Link to="/results" className="hover:text-white transition-colors">Results</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-lg mb-4">Our Programs</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link to="/courses" className="hover:text-white transition-colors">10th Boards</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">11th Science</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">12th Science</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">JEE Preparation</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">NEET Preparation</Link></li>
              <li><Link to="/courses" className="hover:text-white transition-colors">CET Preparation</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-2">
                <MapPin className="h-5 w-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <span>199C Sopannagar Saswad, Pune - 412301, Maharashtra</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="h-5 w-5 text-sky-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 9822396487</a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="h-5 w-5 text-sky-400 flex-shrink-0" />
                <a href="mailto:phenixacademy@gmail.com" className="hover:text-white transition-colors">phenixacademy@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; 2026 Phenix Academy. All rights reserved. | Ultimate solution for every problem</p>
        </div>
      </div>
    </footer>
  );
}
