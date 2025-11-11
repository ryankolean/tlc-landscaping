import { Phone, MapPin, Mail, Facebook, Instagram, Leaf } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-green-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Leaf className="w-8 h-8 text-green-400" />
              <div>
                <div className="text-xl font-bold">TLC Landscaping</div>
                <div className="text-sm text-green-300">The TLC Your Lawn Deserves</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Professional landscaping and lawn care services in Waterford, Michigan since 2008.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-white/20 transition"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 p-2 rounded-lg hover:bg-white/20 transition"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <button
                onClick={() => scrollToSection('services')}
                className="block text-gray-300 hover:text-green-400 transition"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="block text-gray-300 hover:text-green-400 transition"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block text-gray-300 hover:text-green-400 transition"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block text-gray-300 hover:text-green-400 transition"
              >
                Contact
              </button>
            </nav>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Lawn Mowing & Care</li>
              <li>Landscape Design</li>
              <li>Spring & Fall Cleanup</li>
              <li>Mulching & Edging</li>
              <li>Hardscaping</li>
              <li>Snow Removal</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Info</h3>
            <div className="space-y-3">
              <a href="tel:2486189481" className="flex items-start space-x-3 text-gray-300 hover:text-green-400 transition">
                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>(248) 618-9481</span>
              </a>
              <div className="flex items-start space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <div>5266 Tubbs Rd</div>
                  <div>Waterford, MI 48327</div>
                </div>
              </div>
              <div className="flex items-start space-x-3 text-gray-300">
                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>info@tlclandscaping.com</span>
              </div>
            </div>

            <div className="mt-4 p-4 bg-white/10 rounded-lg">
              <div className="font-semibold mb-2">Business Hours</div>
              <div className="text-sm text-gray-300 space-y-1">
                <div>Mon-Fri: 7am - 6pm</div>
                <div>Sat: 8am - 4pm</div>
                <div>Sun: Closed</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              {currentYear} TLC Landscaping. All rights reserved.
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span className="bg-white/10 px-3 py-1 rounded">Licensed & Insured</span>
              <span className="bg-white/10 px-3 py-1 rounded">Family Owned</span>
              <span className="bg-white/10 px-3 py-1 rounded">15+ Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
