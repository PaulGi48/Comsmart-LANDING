import { Award, GitBranch, Headphones } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "Vendor-Certified Installers",
    description: "Professional installation by certified technicians"
  },
  {
    icon: GitBranch,
    title: "End-to-End Project Delivery",
    description: "From design to installation to maintenance"
  },
  {
    icon: Headphones,
    title: "24/7 Support & Maintenance",
    description: "Round-the-clock technical support"
  }
];

export default function KeyHighlights() {
  return (
    <section className="py-16 bg-gradient-to-r from-brand-red-30 via-brand-light to-brand-blue-30 dark:from-brand-dark dark:via-brand-dark dark:to-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((highlight, index) => {
            const IconComponent = highlight.icon;
            return (
              <div key={index} className="text-center glossy-card p-6 rounded-xl hover:scale-105 transition-all duration-300" data-testid={`highlight-${index}`}>
                <div className="bg-gradient-to-r from-brand-red to-brand-blue w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-brand-dark dark:border-brand-light shadow-lg">
                  <IconComponent className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-brand-dark dark:text-brand-light" data-testid={`highlight-title-${index}`}>
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300" data-testid={`highlight-description-${index}`}>
                  {highlight.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
