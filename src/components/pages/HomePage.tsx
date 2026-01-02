"use client"

import { useState } from 'react'
import dynamic from 'next/dynamic'
import LoadingScreen from '@/components/LoadingScreen'
import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ThemeToggle from '@/components/ThemeToggle'

// Dynamically import the modal to reduce initial bundle size
const EnquiryModal = dynamic(() => import('@/components/EnquiryModal'), {
  ssr: false
})

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null)

  const handleOpenModal = (serviceId?: string) => {
    setSelectedServiceId(serviceId || null)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedServiceId(null)
  }

  if (isLoading) {
    return <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
  }

  return (
    <div className="min-h-screen bg-brand-light dark:bg-brand-dark transition-colors duration-300">
      <Navigation onOpenModal={() => handleOpenModal()} />
      <main>
        <HeroSection onOpenModal={() => handleOpenModal()} />
        <ServicesSection onOpenServiceModal={handleOpenModal} />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
      <ThemeToggle />
      
      <EnquiryModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        serviceId={selectedServiceId}
      />
    </div>
  )
}