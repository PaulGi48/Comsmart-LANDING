import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  onOpenModal: () => void;
}

export default function Navigation({ onOpenModal }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-brand-light dark:bg-brand-dark shadow-lg sticky top-0 z-50 border-b-2 border-brand-dark dark:border-brand-light">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex-shrink-0">
            <Logo data-testid="nav-logo" />
          </div>
          
          {/* Desktop Navigation - Better spacing for different screen sizes */}
          <div className="hidden lg:flex space-x-6 xl:space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors font-medium text-sm xl:text-base"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors font-medium text-sm xl:text-base"
              data-testid="nav-about"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors font-medium text-sm xl:text-base"
              data-testid="nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors font-medium text-sm xl:text-base"
              data-testid="nav-projects"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-brand-dark dark:text-brand-light hover:text-brand-red transition-colors font-medium text-sm xl:text-base"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          {/* CTA Button - Responsive sizing */}
          <div className="hidden lg:block">
            <Button 
              onClick={onOpenModal}
              className="bg-gradient-to-r from-brand-red to-brand-blue text-white px-4 py-2 xl:px-6 border-2 border-brand-dark dark:border-brand-light hover:shadow-lg font-semibold text-sm xl:text-base"
              data-testid="button-free-survey"
            >
              Free Enquiry
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-dark dark:text-brand-light hover:text-brand-red p-2 rounded-md"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-light dark:bg-brand-dark border-t-2 border-brand-dark dark:border-brand-light shadow-lg" data-testid="mobile-menu">
          <div className="px-3 sm:px-4 py-4 space-y-2">
            <button 
              onClick={() => scrollToSection('home')}
              className="block w-full text-left text-brand-dark dark:text-brand-light hover:text-brand-red font-medium py-2 px-2 rounded-md hover:bg-brand-red-30 transition-all duration-200"
              data-testid="mobile-nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left text-brand-dark dark:text-brand-light hover:text-brand-red font-medium py-2 px-2 rounded-md hover:bg-brand-red-30 transition-all duration-200"
              data-testid="mobile-nav-about"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-brand-dark dark:text-brand-light hover:text-brand-red font-medium py-2 px-2 rounded-md hover:bg-brand-red-30 transition-all duration-200"
              data-testid="mobile-nav-services"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left text-brand-dark dark:text-brand-light hover:text-brand-red font-medium py-2 px-2 rounded-md hover:bg-brand-red-30 transition-all duration-200"
              data-testid="mobile-nav-projects"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left text-brand-dark dark:text-brand-light hover:text-brand-red font-medium py-2 px-2 rounded-md hover:bg-brand-red-30 transition-all duration-200"
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
            <div className="pt-3 mt-3 border-t border-gray-300 dark:border-gray-600">
              <Button 
                onClick={() => {
                  onOpenModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-brand-red to-brand-blue text-white border-2 border-brand-dark dark:border-brand-light font-semibold py-3 hover:shadow-lg hover:scale-105 transition-all duration-300"
                data-testid="mobile-button-free-survey"
              >
                Free Enquiry
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
