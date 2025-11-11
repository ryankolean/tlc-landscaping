import { Phone, ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-amber-50 to-green-50 pt-20">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Pristine suburban lawn with fresh mowing lines"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex flex-wrap justify-center gap-3">
            <span className="inline-block bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Licensed & Insured
            </span>
            <span className="inline-block bg-amber-800 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Family Owned
            </span>
            <span className="inline-block bg-green-700 text-white px-4 py-2 rounded-full text-sm font-semibold">
              Serving Waterford 15+ Years
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your
            <span className="block text-green-700">Outdoor Space</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Professional landscaping and lawn care services in Waterford, MI. Experience the difference of quality craftsmanship and reliable service.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="tel:2486189481"
              className="flex items-center space-x-2 bg-green-700 text-white px-8 py-4 rounded-lg hover:bg-green-800 transition text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              <span>Call (248) 618-9481</span>
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center space-x-2 bg-white text-green-700 px-8 py-4 rounded-lg hover:bg-gray-50 transition text-lg font-semibold border-2 border-green-700 shadow-lg"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow">
              <div className="text-3xl font-bold text-green-700">15+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow">
              <div className="text-3xl font-bold text-green-700">500+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow">
              <div className="text-3xl font-bold text-green-700">100%</div>
              <div className="text-sm text-gray-600">Satisfaction</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow">
              <div className="text-3xl font-bold text-green-700">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection('services')}
          className="text-green-700 hover:text-green-800 transition"
          aria-label="Scroll to services"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </button>
      </div>
    </section>
  );
}
