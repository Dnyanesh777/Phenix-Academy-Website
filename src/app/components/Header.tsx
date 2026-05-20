import { Link, useLocation } from "react-router";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navigation = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Results", path: "/results" },
    { name: "Success Stories", path: "/success-stories" },
    { name: "Courses", path: "/courses" },
    { name: "Gallery", path: "/gallery" },
    { name: "Infrastructure", path: "/infrastructure" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "FAQ", path: "/faq" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="bg-[#222831] shadow-sm sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-[#393E46] to-[#222831] text-[#EEEEEE] py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919822396487" className="flex items-center gap-2 hover:text-[#00ADB5]">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">+91 9822396487</span>
            </a>
            <a href="mailto:phenixacademy@gmail.com" className="flex items-center gap-2 hover:text-[#00ADB5]">
              <Mail className="h-4 w-4" />
              <span className="hidden sm:inline">phenixacademy@gmail.com</span>
            </a>
          </div>
          <div className="text-xs sm:text-sm">
            <span className="hidden sm:inline">Saswad's Leading Coaching Institute</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-20 gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <Logo className="w-14 h-14" />
            <div>
              <h1 className="text-2xl text-[#EEEEEE]">Phenix Academy</h1>
              <p className="text-xs text-[#CCCCCC]">Ultimate solution for every problem</p>
            </div>
          </Link>

          <div className="hidden lg:flex flex-1 items-center gap-6 min-w-0">
            {/* Desktop Navigation */}
            <nav className="flex flex-1 min-w-0 items-center gap-6 overflow-x-auto">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm whitespace-nowrap transition-colors ${
                    isActive(item.path)
                      ? "text-[#00ADB5]"
                      : "text-[#EEEEEE] hover:text-[#00ADB5]"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-[#EEEEEE]"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-[#00ADB5]/20 bg-[#222831]">
          <div className="px-4 py-4 space-y-3">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 px-4 rounded-lg transition-colors ${
                  isActive(item.path)
                    ? "bg-[#00ADB5]/15 text-[#00ADB5]"
                    : "text-[#EEEEEE] hover:bg-[#00ADB5]/10"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
