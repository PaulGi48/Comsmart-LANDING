const projects = [
  {
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    title: "Luxury Residential Smart Home",
    description: "Complete smart automation with lighting, climate, and security integration",
    outcome: "Reduced energy usage by 18%"
  },
  {
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    title: "Corporate Office Complex",
    description: "Full office automation, fire prevention, and structured cabling",
    outcome: "Enhanced safety compliance"
  },
  {
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
    title: "Enterprise Data Center",
    description: "Advanced telecommunications and network infrastructure deployment",
    outcome: "Improved connectivity by 200%"
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-r from-brand-red-30 via-brand-light to-brand-blue-30 dark:from-brand-dark dark:via-brand-dark dark:to-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark dark:text-brand-light mb-6" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300" data-testid="projects-subtitle">
            Successful implementations across Lagos and beyond
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="glossy-card rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 border-2 border-brand-dark dark:border-brand-light shadow-xl"
              data-testid={`project-card-${index}`}
            >
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover border-b-2 border-brand-dark dark:border-brand-light"
                data-testid={`project-image-${index}`}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-brand-dark dark:text-brand-light" data-testid={`project-title-${index}`}>
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>
                <div className="text-sm text-brand-red font-semibold bg-gradient-to-r from-brand-red-30 to-brand-blue-30 p-2 rounded-lg border border-brand-dark dark:border-brand-light" data-testid={`project-outcome-${index}`}>
                  ✓ {project.outcome}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
