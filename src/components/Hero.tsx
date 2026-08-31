import React from 'react';

export const Hero = () => {
  // Note: Replace '/student-laptop.png' with the actual 1st picture (student on laptop/bean bag)
  return (
    <section
      className="min-h-screen bg-[1a4fd6] flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[1a4fd6]"></div>
      <div className="relative container mx-auto px-4 py-20 max-w-7xl text-center">
        <img
          src="/student-laptop.png" // Placeholder: 1st picture as logo/hero image
          alt="Student on laptop with bean bag"
          className="hidden md:block w-80 md:w-96 rounded-2xl mb-8"
        />
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          We are bringing overseas education within everyone's reach
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Our tech-enabled solutions help international students and recruitment partners choose the best global universities
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="bg-[ff7043] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            Start Your Journey
          </button>
          <button
            className="bg-white text-[1a4fd6] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18.5 2.5a10 10 0 1 1-7.6 15.9"></path>
            </svg>
            WhatsApp chat
          </button>
        </div>
      </div>
    </section>
  );
};