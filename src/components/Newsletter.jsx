import React from 'react';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  return (
    <section className=" bg-white py-20 ">
      <div className=" px-6">
        <div className="relative overflow-hidden rounded-[3rem] px-8 py-16 md:px-16 md:py-20 shadow-2xl">
         
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16  backdrop-blur-md rounded-2xl mb-6">
              <Mail className="text-gray-600 w-8 h-8" />
            </div>
            
            <h2 className="text-3xl md:text-5xl text-gray-600 font- mb-4 ">
              Don't Miss the <span className="text-gray-600">New Drops.</span>
            </h2>
            
            <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-80">
              Subscribe to get early access to new Electronics, Fashion trends, and exclusive member-only discounts.
            </p>

            <form  className="max-w-md mx-auto">
              <div className="relative group">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-6 py-5  text-gray-600  backdrop-blur-md border border-white/20 rounded-2xl  placeholder:text-gray-600 ocus:outline-none focus:ring-2 focus:ring-purple-400 transition-all group-hover:bg-white/15"
                  required
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-2 bottom-2 px-6 bg-white text-gray-600 font-bold rounded-xl hover:bg-purple-100 transition-all flex items-center gap-2 active:scale-95"
                >
                  <span className="hidden text-gray-600 sm:inline">Join Now</span>
                  <Send size={18} />
                </button>
              </div>
              <p className="mt-4 text-xs text-gray-700 opacity-60">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;