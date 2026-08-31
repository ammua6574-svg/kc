import React, { useState } from 'react';

export const ContactForm = () => {
  const [state, setState] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setState({ ...state, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for form submission logic
    alert('Thank you! Your message has been sent. We will contact you shortly.');
    setState({ name: '', email: '', phone: '', country: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-[fafafa]">
      <div className="max-w-md mx-auto px-4">
        <h2 className="text-2xl font-bold text-[1a4fd6] text-center mb-8">Contact Now for Admission Assistance</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Full name"
              value={state.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-[1a4fd6] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Email</label>
            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={state.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-[1a4fd6] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="+1 234 567 890"
              value={state.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-[1a4fd6] transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Country of Interest</label>
            <select
              name="country"
              value={state.country}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-[1a4fd6] transition-colors appearance-none bg-white"
            >
              <option value="">Select a country</option>
              <option value="Georgia">Georgia</option>
              <option value="Russia">Russia</option>
              <option value="Hungary">Hungary</option>
              <option value="Lithuania">Lithuania</option>
              <option value="Malaysia">Malaysia</option>
              <option value="Timor-Leste">Timor-Leste</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-2">Message</label>
            <textarea
              name="message"
              placeholder="How can we help you?"
              value={state.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:outline-none focus:border-[1a4fd6] transition-colors resize-h"
              rows={4}
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-[ff7043] text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition-colors"
          >
            Contact Now
          </button>
        </form>
        <div className="mt-6 text-center">
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="text-[1a4fd6] font-medium hover:underline"
          >
            WhatsApp us directly
          </a>
        </div>
      </div>
    </section>
  );
};