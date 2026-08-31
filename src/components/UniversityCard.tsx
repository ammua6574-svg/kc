import React from 'react';

export const UniversityCard = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[1a4fd6] mb-6">
              Study MBBS in Timor-Leste
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              Universidade Católica Timorense (UCT) — São João Paulo II, Dili
            </p>

            {/* Tuition Table */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-12">
              <h3 className="text-xl font-bold text-[1a4fd6] mb-6">Tuition Table (2026)</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p>Year 1: $6,200</p>
                  <p>Year 2: $3,680</p>
                  <p>Year 3: $3,180</p>
                </div>
                <div>
                  <p>Year 4 (18 months): $4,770</p>
                  <p className="font-bold text-[1a4fd6]">Total: $17,830</p>
                </div>
              </div>
            </div>

            {/* Additional Costs */}
            <div className="space-y-4 text-sm">
              <p className="text-gray-600">
                <span className="font-medium">Additional costs:</span>
                Hostel (food + accommodation) $1,650/6 months, Enrollment Fee $1,350, Application Fee $300, Uniform $180, Ticket & Visa ~Rs. 150,000
              </p>
            </div>

            {/* Tagline */}
            <div className="mt-8 p-6 rounded-2xl bg-[1a4fd6] text-white">
              <h4 className="text-xl font-bold mb-2">Train Smarter.</h4>
              <p>Study at Timor-Leste's Ultra-Modern Private Medical University</p>
            </div>

            {/* Admissions Banner */}
            <div className="mt-10 p-6 rounded-2xl bg-[ff7043] text-white text-center">
              <h3 className="text-bold text-lg mb-2">Admissions Open — Limited Seats Available</h3>
              <button
                className="bg-white text-[1a4fd6] px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Register Now
              </button>
            </div>
          </div>

          {/* Image placeholder */}
          <div>
            <img
              src="/uct-campus.png" // Placeholder: Universidade Católica Timorense
              alt="Universidade Católica Timorense campus"
              className="rounded-2xl w-full h-[300] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};