import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Products from './components/Products';
import Gallery from './components/Gallery';
import Machinery from './components/Machinery';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [enquiryModal, setEnquiryModal] = useState({
    isOpen: false,
    productName: '',
  });

  const handleOpenEnquiry = (productName = '') => {
    setEnquiryModal({
      isOpen: true,
      productName,
    });
  };

  const handleCloseEnquiry = () => {
    setEnquiryModal((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar onOpenEnquiry={handleOpenEnquiry} />
        <main>
          <Hero />
          <AboutUs />
          <Services onOpenEnquiry={handleOpenEnquiry} />
          <Products onOpenEnquiry={handleOpenEnquiry} />
          <Gallery onOpenEnquiry={handleOpenEnquiry} />
          <Machinery />
          <WhyChooseUs />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <EnquiryModal
          isOpen={enquiryModal.isOpen}
          initialProductName={enquiryModal.productName}
          onClose={handleCloseEnquiry}
        />
      </div>
    </MotionConfig>
  );
}
