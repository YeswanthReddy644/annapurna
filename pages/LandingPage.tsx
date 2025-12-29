
import React from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="relative">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1920" 
          alt="Background" 
          className="w-full h-full object-cover opacity-10 blur-sm"
        />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 lg:py-32 text-center">
        <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
          Experience the Taste of <br/>
          <span className="text-orange-600">Pure Homely Food</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          From Annapurna's kitchen to your doorstep. We serve delicious, fresh, 
          and traditional meals prepared with the finest ingredients.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white text-lg px-10 py-4 rounded-xl font-semibold transition-all shadow-xl shadow-orange-200"
          >
            Order Now
          </button>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4 mx-auto text-2xl">🏠</div>
            <h3 className="text-xl font-bold mb-2">Home Cooked</h3>
            <p className="text-gray-500">Traditional recipes passed down through generations.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4 mx-auto text-2xl">🌱</div>
            <h3 className="text-xl font-bold mb-2">Fresh Ingredients</h3>
            <p className="text-gray-500">Only the freshest vegetables and spices used daily.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4 mx-auto text-2xl">⚡</div>
            <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
            <p className="text-gray-500">Quick delivery ensuring your food stays hot and tasty.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
