import { Award, Star, Clock, Settings } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Experience",
    description: "Years of delivering top-tier technology solutions in Nigeria"
  },
  {
    icon: Star,
    title: "Quality",
    description: "Products from leading global brands"
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Emergency service and planned maintenance"
  },
  {
    icon: Settings,
    title: "End-to-End",
    description: "From planning to installation to ongoing care"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-brand-light dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark dark:text-brand-light mb-6" data-testid="why-choose-title">
            Why Choose Us
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div key={index} className="text-center glossy-card p-6 rounded-xl hover:scale-105 transition-all duration-300 border-2 border-brand-dark dark:border-brand-light" data-testid={`reason-${index}`}>
                <div className="bg-gradient-to-r from-brand-blue to-brand-red w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-brand-dark dark:border-brand-light shadow-lg">
                  <IconComponent className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-brand-dark dark:text-brand-light" data-testid={`reason-title-${index}`}>
                  {reason.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300" data-testid={`reason-description-${index}`}>
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
