import React from 'react';

const stats = [
  { label: "Happy Customers", value: "10K+", suffix: "Global users trust us" },
  { label: "Premium Products", value: "500+", suffix: "Curated collections" },
  { label: "Store Categories", value: "50+", suffix: "Everything you need" },
  { label: "Expert Support", value: "24/7", suffix: "Always here to help" },
];

const Stats = () => {
  return (
    <section className="relative py-20 bg-white overflow-hidden">
    
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="relative inline-block">
                <div className="text-4xl md:text-5xl font-black text-gray-600 mb-2 tracking-tighter transition-transform duration-300 group-hover:scale-110">
                  {stat.value}
                </div>
            
                <div className="w-10 h-1 bg-purple-500 mx-auto rounded-full mb-4 opacity-50 group-hover:w-16 group-hover:opacity-100 transition-all"></div>
              </div>
              
              <h3 className="text-lg font-bold text-gray-600 uppercase tracking-widest text-sm mb-1">
                {stat.label}
              </h3>
              <p className="text-gray-600 text-xs md:text-sm italic">
                {stat.suffix}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;