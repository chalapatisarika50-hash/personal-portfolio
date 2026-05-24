import React, { useState } from 'react';
import { TESTIMONIALS } from '../constants.js';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface TestimonialsProps {
  isDarkMode: boolean;
}

export default function Testimonials({ isDarkMode }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section 
      id="testimonials" 
      className={`py-24 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode 
          ? 'bg-slate-950 text-white border-t border-slate-900' 
          : 'bg-white text-zinc-900 border-t border-zinc-100'
      }`}
    >
      {/* Decorative vectors */}
      <div className="absolute top-[20%] right-[5%] text-zinc-100 dark:text-slate-900/40 opacity-40 select-none pointer-events-none">
        <Quote className="w-48 h-48 stroke-[1]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold tracking-widest text-indigo-600 dark:text-teal-400 uppercase inline-block font-mono">
            Client Verification
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">
            Acreage Testimonials & Evaluations
          </h2>
          <div className="h-1 w-12 bg-indigo-600 dark:bg-teal-400 mx-auto rounded-full"></div>
        </div>

        {/* Carousel slide container */}
        <div className={`p-8 md:p-10 rounded-3xl border shadow-xl flex flex-col md:flex-row items-center gap-8 ${
          isDarkMode 
            ? 'bg-slate-900 border-slate-850' 
            : 'bg-zinc-50 border-zinc-200/90'
        }`}>
          
          {/* Client Avatar Graphic */}
          <div className="relative shrink-0">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-indigo-600 dark:border-teal-400 shadow-md">
              <img 
                src={currentTestimonial.avatar} 
                alt={currentTestimonial.clientName} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover" 
              />
            </div>
            <span className="absolute -bottom-1 -right-1 p-1 bg-indigo-600 text-white rounded-full flex items-center justify-center">
              <Quote className="w-3.5 h-3.5 fill-current" />
            </span>
          </div>

          {/* Feedback details */}
          <div className="flex-1 space-y-4">
            
            {/* Rating Stars list */}
            <div className="flex items-center gap-1">
              {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                <Star key={i} className="w-4.5 h-4.5 text-amber-400 fill-current" />
              ))}
            </div>

            {/* Critique wordings */}
            <p className="text-sm md:text-base italic text-zinc-700 dark:text-zinc-250 leading-relaxed font-display">
              "{currentTestimonial.review}"
            </p>

            {/* Name/Company */}
            <div>
              <h4 className="text-sm font-extrabold tracking-tight uppercase font-mono text-zinc-90 lower-leading">
                {currentTestimonial.clientName}
              </h4>
              <p className="text-xs text-zinc-500 mt-1 dark:text-zinc-400">
                {currentTestimonial.role} - <strong className="text-indigo-600 dark:text-teal-400 font-bold">{currentTestimonial.company}</strong>
              </p>
            </div>

          </div>

        </div>

        {/* Carousel indicators & toggles bar */}
        <div className="flex items-center justify-between mt-8">
          
          {/* Index Dots */}
          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === i ? 'w-6 bg-indigo-600 dark:bg-teal-400' : 'w-2 bg-zinc-300 dark:bg-slate-800'
                }`}
                title={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Sliding buttons */}
          <div className="flex items-center gap-2">
            
            <button
              onClick={prevReview}
              className={`p-2 rounded-xl border transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-zinc-300 hover:bg-slate-800' 
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
              }`}
              title="Previous evaluation"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>

            <button
              onClick={nextReview}
              className={`p-2 rounded-xl border transition-all ${
                isDarkMode 
                  ? 'bg-slate-900 border-slate-800 text-zinc-300 hover:bg-slate-800' 
                  : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
              }`}
              title="Next evaluation"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
