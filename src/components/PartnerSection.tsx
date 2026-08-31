import React from 'react';

const countryFlags = [
  'Austria',
  'Croatia',
  'Denmark',
  'Georgia',
  'Hungary',
  'Italy',
  'Latvia',
  'Lithuania',
  'Japan',
  'Malaysia',
  'Singapore',
  'South Korea',
];

export const PartnerSection = () => {
  return (
    <section id="partner" className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-[1a4fd6] mb-8 text-center">
          Partner with KC — Grow Your Study Abroad Business
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {countryFlags.map((country) => (
            <div
              key={country}
              className="bg-gray-50 p-6 rounded-xl text-center border border-gray-200"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-md mx-auto mb-4 flex items-center justify-center">
                {/* Flag icon placeholder - could use lucide-react or SVG */}
                {country.charAt(0)}
              </div>
              <p className="text-sm text-gray-600">{country}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-[ff7043]">99%</div>
            <div className="text-gray-600 mt-1">Student Visa Success Rate</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-[ff7043]">On-Time</div>
            <div className="text-gray-600 mt-1">Commissions</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-[ff7043]">360°</div>
            <div className="text-gray-600 mt-1">Support</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-2xl font-bold text-[ff7043]">EdTech</div>
            <div className="text-gray-600 mt-1">Platform</div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-xl font-bold text-[1a4fd6]">27+</div>
            <div className="text-gray-600 mt-1">Years Expertise</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-xl font-bold text-[1a4fd6]">45+</div>
            <div className="text-gray-600 mt-1">Countries</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-xl font-bold text-[1a4fd6]">1200+</div>
            <div className="text-gray-600 mt-1">Universities</div>
          </div>
          <div className="bg-gray-50 p-4 rounded-xl text-center">
            <div className="text-xl font-bold text-[1a4fd6]">100K+</div>
            <div className="text-gray-600 mt-1">Courses</div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button
            className="bg-[1a4fd6] text-white px-8 py-3 rounded-full font-semibold hover:bg-[0d47a1] transition-colors"
          >
            Partner with us
          </button>
        </div>
      </div>
    </section>
  );
};