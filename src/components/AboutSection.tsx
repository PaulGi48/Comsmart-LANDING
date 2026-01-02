export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-brand-light dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-dark dark:text-brand-light mb-6" data-testid="about-title">
            About Us
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto" data-testid="about-subtitle">
            COMS MART LIMITED is a Lagos-based technology supplier specializing in the sales, procurement, 
            and supply of communication and security engineering devices, equipment, and accessories.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern office building representing COMS MART headquarters" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
          <div>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6" data-testid="about-description-1">
              We deliver integrated solutions in smart home automation, fire prevention systems, 
              and telecommunications infrastructure, serving homeowners, developers, offices, and institutions.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6" data-testid="about-description-2">
              From design and procurement to installation and after-sales support, we ensure every 
              project meets international standards of safety, performance, and reliability.
            </p>
            <div className="glossy-card p-6 rounded-lg border-2 border-brand-dark dark:border-brand-light" data-testid="location-info">
              <h4 className="font-semibold text-brand-dark dark:text-brand-light mb-2">Our Location</h4>
              <p className="text-gray-700 dark:text-gray-300">28 Michael Adekoya Street, Ilupeju, Lagos State, Nigeria</p>
            </div>
          </div>
        </div>
        
        {/* Leadership Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-brand-dark dark:text-brand-light text-center mb-12" data-testid="leadership-title">
            Leadership
          </h3>
          <div className="max-w-2xl mx-auto">
            <div className="glossy-card p-8 rounded-xl transition-all duration-300 border-2 border-brand-dark dark:border-brand-light hover:scale-105" data-testid="leadership-card">
              <div className="flex flex-col md:flex-row items-center text-center md:text-left">
                <div className="w-24 h-24 bg-gradient-to-r from-brand-red to-brand-blue rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4 md:mb-0 md:mr-6 border-2 border-brand-dark dark:border-brand-light shadow-lg">
                  PS
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2" data-testid="ceo-name">
                    Paul Sodipo
                  </h4>
                  <p className="text-brand-red font-semibold mb-3" data-testid="ceo-title">
                    Chairman & CEO
                  </p>
                  <p className="text-gray-700 dark:text-gray-300" data-testid="ceo-description">
                    Leading COMS MART LIMITED's vision with technical expertise, industry insight, 
                    and operational excellence in smart technology solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
