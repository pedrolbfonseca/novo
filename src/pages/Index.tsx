import React from 'react';
import MainLayout from '@/components/MainLayout';
import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import SuppliersSection from '@/components/SuppliersSection';
import PricingOffer from '@/components/PricingOffer';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <MainLayout showBackground={true}>
      <Hero />
      <Benefits />
      <PricingOffer />
      <SuppliersSection />
      <FAQ />
      <Footer />
    </MainLayout>
  );
};

export default Index;
