import { Leaf, Scissors, TreePine, Waves, Snowflake, Hammer } from 'lucide-react';

const services = [
  {
    icon: Leaf,
    title: 'Spring Cleanup',
    description: 'Prepare your lawn for the growing season with comprehensive spring cleanup services.',
    seasonal: 'Spring',
  },
  {
    icon: Scissors,
    title: 'Weekly Mowing',
    description: 'Professional lawn mowing and trimming to keep your property looking pristine all season.',
    seasonal: 'Summer',
  },
  {
    icon: TreePine,
    title: 'Landscape Design',
    description: 'Custom landscape design and installation to create your dream outdoor space.',
    seasonal: 'Year-Round',
  },
  {
    icon: Waves,
    title: 'Mulching & Edging',
    description: 'Fresh mulch installation and clean edging to enhance your landscape beds.',
    seasonal: 'Spring/Summer',
  },
  {
    icon: Scissors,
    title: 'Pruning & Trimming',
    description: 'Expert shrub and tree trimming to maintain healthy, attractive plants.',
    seasonal: 'Year-Round',
  },
  {
    icon: Leaf,
    title: 'Fall Leaf Removal',
    description: 'Complete leaf removal and fall cleanup to prepare your lawn for winter.',
    seasonal: 'Fall',
  },
  {
    icon: Snowflake,
    title: 'Snow Removal',
    description: 'Reliable snow plowing and removal services to keep your property safe and accessible.',
    seasonal: 'Winter',
  },
  {
    icon: Hammer,
    title: 'Hardscaping',
    description: 'Patios, walkways, retaining walls, and other hardscape features for your property.',
    seasonal: 'Year-Round',
  },
];

export default function Services() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">
            Comprehensive landscaping and lawn care solutions for residential and commercial properties throughout Oakland County
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-amber-50 p-6 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-green-100"
              >
                <div className="bg-green-700 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="inline-block bg-amber-800 text-white text-xs px-3 py-1 rounded-full mb-3">
                  {service.seasonal}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-br from-green-700 to-green-800 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Why Choose TLC Landscaping?</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <div>
              <div className="text-4xl font-bold mb-2">Attention to Detail</div>
              <p className="text-green-100">Every project receives meticulous care and precision</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Reliable Service</div>
              <p className="text-green-100">On-time, professional service you can count on</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Competitive Pricing</div>
              <p className="text-green-100">Quality service at fair, transparent prices</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Local Expertise</div>
              <p className="text-green-100">15+ years serving the Waterford community</p>
            </div>
          </div>
          <button
            onClick={scrollToContact}
            className="mt-8 bg-white text-green-700 px-8 py-4 rounded-lg hover:bg-gray-100 transition text-lg font-semibold shadow-lg"
          >
            Get Your Free Estimate Today
          </button>
        </div>

        <div className="mt-12 bg-amber-50 border-l-4 border-amber-800 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-gray-900 mb-2">Satisfaction Guarantee</h4>
          <p className="text-gray-700">
            Your satisfaction is our priority. We stand behind our work with a 100% satisfaction guarantee. If you're not completely happy with our service, we'll make it right.
          </p>
        </div>
      </div>
    </section>
  );
}
