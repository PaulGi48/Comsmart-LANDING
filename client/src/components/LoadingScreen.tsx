export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-brand-light dark:bg-brand-dark flex items-center justify-center">
      <div className="flex flex-col items-center space-y-8">
        {/* Loading Logo */}
        <div className="relative">
          <div className="loading-spinner w-32 h-32 border-8 border-brand-red-30 border-t-brand-red rounded-full"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="logo-c text-8xl font-bold">C</div>
          </div>
        </div>
        
        {/* Loading Text */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brand-dark dark:text-brand-light mb-2">
            COMS MART LIMITED
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Loading smart technology solutions...
          </p>
        </div>
        
        {/* Progress Dots */}
        <div className="flex space-x-2">
          <div className="w-3 h-3 bg-brand-red rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-brand-blue rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          <div className="w-3 h-3 bg-brand-red rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </div>
  );
}