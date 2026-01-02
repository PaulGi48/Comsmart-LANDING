import { useState } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import KeyHighlights from "@/components/KeyHighlights";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import EnquiryModal from "@/components/EnquiryModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();

  const openModal = () => {
    setSelectedService(undefined);
    setIsModalOpen(true);
  };

  const openServiceModal = (serviceId: string) => {
    setSelectedService(serviceId);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedService(undefined);
  };

  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark">
      <Navigation onOpenModal={openModal} />
      <HeroSection onOpenModal={openModal} />
      <KeyHighlights />
      <AboutSection />
      <ServicesSection onOpenServiceModal={openServiceModal} />
      <WhyChooseUs />
      <ProjectsSection />
      <ContactSection />
      <Footer />
      <EnquiryModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        selectedService={selectedService}
      />
    </div>
  );
}
