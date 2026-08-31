import React from 'react';

const countriesData = [
  {
    name: 'Georgia',
    range: '$5,500–$7,000/yr',
    universities: [
      'Georgian National University (SEU)',
      'Alte University',
      'Tbilisi Medical Academy',
      'Caucasus University',
      'Grigol Robakidze University',
    ],
  },
  {
    name: 'Russia',
    range: '$10,000/yr',
    universities: ['Synergy University (Moscow)'],
  },
  {
    name: 'Hungary',
    range: '€14,000–€15,000/yr',
    universities: ['University of Debrecen', 'University of Pécs'],
  },
  {
    name: 'Lithuania',
    range: '€13,000/yr',
    universities: ['Vilnius University'],
  },
  {
    name: 'Malaysia',
    range: '$12,000–$34,000/yr',
    universities: [
      'Monash University Malaysia',
      "Taylor's University",
      'Sunway University',
      'Lincoln University College',
    ],
  },
];

const whyChooseItems = [
  { icon: 'Shield', title: 'Global Recognition', desc: 'NMC, WHO, ECFMG-USA, GMC-UK approved' },
  { icon: 'Clock', title: 'Early Clinical Exposure', desc: '2nd/3rd year rotations' },
  { icon: 'DollarSign', title: 'Affordable Tuition & Living', desc: '' },
  { icon: 'MapPin', title: 'Simplified Entry', desc: '12th PCB 50–75%' },
];

export const MedicalPrograms = () => {
  return (
    <section id="medical" className="py-24 bg-[fafafa]">
      <div className="max-w-[1200px] mx-auto px-4">
        <h2 className="text-3xl font-bold text-[1a4fd6] mb-8 text-center">
          Start Your Medical Journey in 2026
        </h2>
        <p className="text-lg text-gray-600 mb-8 text-center max-w-2xl mx-auto">
          Become a World-Class Doctor with Globally Recognized Degrees
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {countriesData.map((country) => (
            <div
              key={country.name}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg hover:transition-shadow duration-300"
            >
              <h3 className="text-xl font-bold text-[1a4fd6] mb-3">
                {country.name}: {country.range}
              </h3>
              <ul className="space-y-2 text-gray-70 text-sm">
                {country.universities.map((uni, i) => (
                  <li key={i} className="flex gap-2">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                    {uni}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-12">
          {whyChooseItems.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl border-l-4 border-[ff7043] bg-white hover:border-[1a4fd6] transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[ff7043] flex items-center justify-center text-white mb-3">
                <{item.icon === 'Shield' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                )}
                <{item.icon === 'Clock' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                )}
                <{item.icon === 'DollarSign' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <line x1="18" y1="10" x2="12" y2="10"></line>
                    <line x1="12" y1="1" x2="6" y2="10"></line>
                  </svg>
                )}
                <{item.icon === 'MapPin' && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                )}/>
              </div>
              <h4 className="text-bold text-[1a4fd6] mb-1">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            className="bg-[1a4fd6] text-white px-8 py-3 rounded-full font-semibold hover:bg-[0d47a1] transition-colors"
          >
            Admissions Open for 2026 Intake!
          </button>
        </div>
      </div>
    </section>
  );
};