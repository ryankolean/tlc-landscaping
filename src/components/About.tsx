import { Award, Users, Shield, Clock } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About TLC Landscaping
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              For over 15 years, TLC Landscaping has been the trusted name in professional lawn care and landscaping services throughout Waterford and Oakland County. Our family-owned business is built on a foundation of quality craftsmanship, reliable service, and genuine care for our clients and their properties.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              We believe every lawn deserves tender loving care. Whether you need weekly maintenance, seasonal cleanup, or a complete landscape transformation, our experienced team treats your property with the same attention to detail we'd give our own homes.
            </p>
            <p className="text-lg text-gray-600 mb-8">
              Licensed, insured, and locally owned, we're proud to be part of the Waterford community. Our commitment goes beyond just maintaining lawns – we're here to enhance your outdoor living experience and create spaces you'll love to enjoy.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Licensed & Insured</div>
                  <div className="text-sm text-gray-600">Fully certified professionals</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Family Owned</div>
                  <div className="text-sm text-gray-600">Local business values</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Shield className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">Quality Guaranteed</div>
                  <div className="text-sm text-gray-600">100% satisfaction promise</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-green-700" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">15+ Years</div>
                  <div className="text-sm text-gray-600">Proven experience</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Freshly mowed suburban lawn with perfect stripes"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/2894182/pexels-photo-2894182.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Well-maintained flower beds and trimmed hedges"
                className="rounded-lg shadow-lg w-full h-64 object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1407322/pexels-photo-1407322.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Clean walkway with manicured landscaping"
                className="rounded-lg shadow-lg w-full h-64 object-cover -mt-8"
              />
              <img
                src="https://images.pexels.com/photos/1876045/pexels-photo-1876045.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Pristine suburban property with lush green lawn"
                className="rounded-lg shadow-lg w-full h-64 object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-green-700/10 to-transparent rounded-lg pointer-events-none" />
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-amber-50 to-green-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">Service Areas</h3>
          <p className="text-lg text-gray-600 text-center mb-8">
            Proudly serving Waterford and surrounding communities in Oakland County
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">Waterford</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">White Lake</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">Clarkston</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">Auburn Hills</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">Pontiac</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">West Bloomfield</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">Lake Orion</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="font-bold text-green-700">Surrounding Areas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
