import React from 'react';
import {Navbar} from './components/Navbar';
import {Hero} from './components/Hero';
import {PartnerSection} from './components/PartnerSection';
import {MedicalPrograms} from './components/MedicalPrograms';
import {UniversityCard} from './components/UniversityCard';
import {ContactForm} from './components/ContactForm';

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <PartnerSection />
      <MedicalPrograms />
      <UniversityCard />
      <ContactForm />
    </div>
  );
};

export default App;