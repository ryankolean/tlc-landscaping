import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Waterford, MI',
    project: 'Complete Landscape Redesign',
    rating: 5,
    text: 'TLC Landscaping transformed our backyard into an absolute paradise. Their attention to detail and professionalism exceeded all expectations. Highly recommend!',
  },
  {
    name: 'Michael Anderson',
    location: 'White Lake, MI',
    project: 'Weekly Lawn Maintenance',
    rating: 5,
    text: 'Been using TLC for three years now. Always on time, always professional, and my lawn has never looked better. The best lawn care service in Oakland County!',
  },
  {
    name: 'Jennifer Martinez',
    location: 'Clarkston, MI',
    project: 'Spring & Fall Cleanup',
    rating: 5,
    text: 'Fantastic service from start to finish. They take pride in their work and it shows. My property looks amazing after their seasonal cleanups. Worth every penny!',
  },
  {
    name: 'David Thompson',
    location: 'Auburn Hills, MI',
    project: 'Commercial Property Maintenance',
    rating: 5,
    text: 'We trust TLC with our commercial property maintenance. Reliable, responsive, and always deliver exceptional results. Our clients always comment on how great our grounds look.',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-700 to-green-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-xl text-green-100">
            Don't just take our word for it – see what our satisfied customers have to say
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-lg mb-4 text-white">{testimonial.text}</p>
              <div className="border-t border-white/20 pt-4">
                <div className="font-bold text-white">{testimonial.name}</div>
                <div className="text-sm text-green-100">{testimonial.location}</div>
                <div className="text-sm text-green-200 italic">{testimonial.project}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30">
            <div className="text-5xl font-bold mb-2">4.9/5</div>
            <div className="flex items-center justify-center space-x-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-green-100">Based on 200+ reviews</div>
          </div>
        </div>
      </div>
    </section>
  );
}
