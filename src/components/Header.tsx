import { Phone, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-2">
            <div className="text-green-800 font-bold text-2xl">TLC</div>
            <div className="text-sm leading-tight">
              <div className="font-semibold text-green-800">Landscaping</div>
              <div className="text-xs text-amber-800">The TLC Your Lawn Deserves</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-green-700 transition">
              Services
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-gray-700 hover:text-green-700 transition">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-green-700 transition">
              About
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-green-700 transition">
              Contact
            </button>
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href="tel:2486189481"
              className="hidden sm:flex items-center space-x-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">(248) 618-9481</span>
            </a>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-3">
              <button onClick={() => scrollToSection('services')} className="text-left text-gray-700 hover:text-green-700 py-2">
                Services
              </button>
              <button onClick={() => scrollToSection('portfolio')} className="text-left text-gray-700 hover:text-green-700 py-2">
                Portfolio
              </button>
              <button onClick={() => scrollToSection('about')} className="text-left text-gray-700 hover:text-green-700 py-2">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-gray-700 hover:text-green-700 py-2">
                Contact
              </button>
              <a
                href="tel:2486189481"
                className="flex items-center space-x-2 bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition w-full justify-center"
              >
                <Phone className="w-4 h-4" />
                <span className="font-semibold">(248) 618-9481</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
