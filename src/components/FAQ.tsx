import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do you offer free estimates?',
    answer: 'Yes! We provide free, no-obligation estimates for all our services. Simply call us at (248) 618-9481 or fill out our contact form, and we\'ll schedule a convenient time to visit your property and provide a detailed quote.',
  },
  {
    question: 'What services do you provide?',
    answer: 'We offer comprehensive landscaping and lawn care services including weekly mowing, spring and fall cleanup, landscape design and installation, mulching and edging, pruning and trimming, hardscaping, and snow removal. We handle both residential and commercial properties.',
  },
  {
    question: 'Do you service commercial properties?',
    answer: 'Absolutely! We provide professional maintenance services for commercial properties including office buildings, retail centers, apartment complexes, and HOA communities. We offer flexible scheduling and can work around your business hours.',
  },
  {
    question: 'What areas do you serve?',
    answer: 'We proudly serve Waterford, White Lake, Clarkston, Auburn Hills, Pontiac, West Bloomfield, Lake Orion, and surrounding communities throughout Oakland County. Contact us to confirm service availability in your area.',
  },
  {
    question: 'Are you licensed and insured?',
    answer: 'Yes, TLC Landscaping is fully licensed and insured. We carry comprehensive liability insurance and workers\' compensation coverage to protect both our clients and our team members.',
  },
  {
    question: 'What are your rates?',
    answer: 'Our rates vary depending on the service, property size, and scope of work. We offer competitive pricing and provide detailed estimates before beginning any project. Contact us for a free quote tailored to your specific needs.',
  },
  {
    question: 'Do you offer maintenance packages?',
    answer: 'Yes! We offer seasonal and annual maintenance packages that can save you money and ensure your property stays beautiful year-round. Packages can include weekly mowing, fertilization, spring and fall cleanups, and more.',
  },
  {
    question: 'How quickly can you start work?',
    answer: 'Our scheduling depends on the season and current workload. We typically can begin lawn maintenance services within 1-2 weeks. For larger projects, we\'ll work with you to establish a timeline that meets your needs.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Find answers to common questions about our services
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-green-50 to-amber-50 rounded-lg border border-green-100 overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-white/50 transition"
                >
                  <span className="font-bold text-lg text-gray-900 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-green-700 transition-transform flex-shrink-0 ${
                      openIndex === index ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center bg-gradient-to-br from-green-700 to-green-800 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-2">Still Have Questions?</h3>
            <p className="text-green-100 mb-6">
              We're here to help! Give us a call or send us a message and we'll get back to you right away.
            </p>
            <a
              href="tel:2486189481"
              className="inline-block bg-white text-green-700 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-semibold"
            >
              Call (248) 618-9481
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
