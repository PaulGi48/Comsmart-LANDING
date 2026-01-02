import { Home, Shield, Network, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Home,
    title: "Smart Home Solutions",
    features: [
      "Automated lighting & climate control",
      "Integrated home security",
      "Energy management tools",
      "Voice & mobile app control"
    ],
    cta: "Book Consultation",
    serviceId: "smart-home"
  },
  {
    icon: Shield,
    title: "Fire Prevention & Safety",
    features: [
      "Fire detection & alarm systems",
      "Suppression systems",
      "Emergency lighting",
      "Compliance planning"
    ],
    cta: "Request Survey",
    serviceId: "fire-safety"
  },
  {
    icon: Network,
    title: "Telecommunications",
    features: [
      "Structured cabling (Cat6, Cat7)",
      "Fiber optic installation",
      "Wi-Fi network design",
      "VoIP/PBX systems"
    ],
    cta: "Schedule Assessment",
    serviceId: "telecommunications"
  },
  {
    icon: Camera,
    title: "Security & Surveillance",
    features: [
      "CCTV (IP & analog)",
      "Access control systems",
      "Intruder alarms",
      "Perimeter protection"
    ],
    cta: "Get Quote",
    serviceId: "security"
  }
];

interface ServicesSectionProps {
  onOpenServiceModal: (serviceId: string) => void;
}

export default function ServicesSection({ onOpenServiceModal }: ServicesSectionProps) {
  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-brand-blue-30 via-brand-light to-brand-red-30 dark:from-brand-dark dark:via-brand-dark dark:to-brand-dark">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-brand-dark dark:text-brand-light mb-4 sm:mb-6" data-testid="services-title">
            Our Services
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto" data-testid="services-subtitle">
            Comprehensive technology solutions for your home and business
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="glossy-card p-4 sm:p-6 rounded-xl transition-all duration-300 hover:scale-105 border-2 border-brand-dark dark:border-brand-light min-h-[300px] sm:min-h-[350px] flex flex-col"
                data-testid={`service-card-${service.serviceId}`}
              >
                <div className="bg-gradient-to-r from-brand-red to-brand-blue w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-6 border-2 border-brand-dark dark:border-brand-light shadow-lg">
                  <IconComponent className="text-white" size={24} />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-brand-dark dark:text-brand-light mb-3 sm:mb-4" data-testid={`service-title-${service.serviceId}`}>
                  {service.title}
                </h3>
                <ul className="text-sm sm:text-base text-gray-600 dark:text-gray-300 space-y-2 mb-4 sm:mb-6 flex-grow">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} data-testid={`service-feature-${service.serviceId}-${featureIndex}`}>
                      • {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => onOpenServiceModal(service.serviceId)}
                  className="bg-gradient-to-r from-brand-red to-brand-blue text-white w-full border-2 border-brand-dark dark:border-brand-light hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold text-sm sm:text-base py-2 sm:py-3"
                  data-testid={`button-${service.serviceId}`}
                >
                  {service.cta}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
