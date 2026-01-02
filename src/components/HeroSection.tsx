import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    alt: "Smart home automation with modern lighting control"
  },
  {
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    alt: "Fire safety system installation in modern building"
  },
  {
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    alt: "Network server room with telecommunications equipment"
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080",
    alt: "Modern office building with security systems"
  }
];

interface HeroSectionProps {
  onOpenModal: () => void;
}

export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Slideshow Container */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${slide.image}')`
            }}
            data-testid={`hero-slide-${index}`}
          />
        ))}
      </div>
      
      {/* Hero Content - Enhanced responsive design */}
      <div className="relative z-10 h-full flex items-center min-h-[50vh] sm:min-h-[60vh] lg:min-h-[70vh]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 text-center w-full">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight" data-testid="hero-title">
            Smarter Homes.<br />
            Safer Buildings.<br />
            <span className="text-brand-red">Stronger Connections.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            COMS MART LIMITED designs, supplies, and maintains smart home automation, 
            fire prevention systems, and telecommunications infrastructure for residential, 
            commercial, and industrial clients.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Button 
              onClick={onOpenModal}
              className="w-full sm:w-auto bg-gradient-to-r from-brand-red to-brand-blue text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold border-2 border-white hover:shadow-2xl hover:scale-105 transition-all duration-300"
              data-testid="button-request-survey"
            >
              Request Free Enquiry
            </Button>
            <Button 
              variant="outline"
              onClick={scrollToProjects}
              className="w-full sm:w-auto border-2 border-white text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold hover:bg-white hover:text-brand-dark bg-transparent backdrop-filter backdrop-blur-md hover:shadow-2xl hover:scale-105 transition-all duration-300"
              data-testid="button-view-projects"
            >
              View Our Projects
            </Button>
          </div>
        </div>
      </div>
      
      {/* Slideshow Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-opacity ${
              index === currentSlide 
                ? 'bg-white opacity-100' 
                : 'bg-white opacity-50'
            }`}
            data-testid={`slide-indicator-${index}`}
          />
        ))}
      </div>
    </section>
  );
}
