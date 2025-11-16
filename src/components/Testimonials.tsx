
import React from 'react';
import { Star, Quote } from 'lucide-react';
import torontoTestimonials from '@/assets/toronto-cn-tower-new.jpg';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Marcus Silva',
      location: 'Vancouver, BC',
      amount: 'CAD $3.2K/month',
      text: 'Started from absolute zero. In 30 days I was already making CAD $2K monthly. Today I\'m at CAD $3.2K/month and growing!',
      image: '/lovable-uploads/1bf7863d-2b22-4dc8-9f66-5c18cb844230.png'
    },
    {
      name: 'Tyroni Bullav',
      location: 'Toronto, ON',
      amount: 'CAD $4.8K/month',
      text: 'The suppliers are pure gold! I managed to negotiate incredible prices and my margin is always above 300%.',
      image: '/lovable-uploads/01a4916b-5e9e-4de8-a15f-2607a77257c8.png'
    },
    {
      name: 'Roberto Chen',
      location: 'Calgary, AB',
      amount: 'CAD $2.7K/month',
      text: 'The import guide saved me thousands in fees. Complete system, no nonsense. Worth every penny!',
      image: '/lovable-uploads/636c4118-0fff-4791-b678-e0ce19dc3346.png'
    }
  ];

  return (
    <div className="relative py-12 sm:py-20 overflow-hidden">
      <CrumpledPaperBackground variant="light-gray" />
      
      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 leading-tight">
            <span className="text-primary">SEE WHAT OUR</span><br />
            <span className="text-gray-900">STUDENTS ARE SAYING</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 font-semibold">
            Real results from real people
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="premium-card p-4 sm:p-6 rounded-lg border-2 border-gray-100 shadow-lg relative">
              <Quote className="w-8 sm:w-12 h-8 sm:h-12 text-primary mb-4" />
              
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 sm:w-5 h-4 sm:h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-gray-600 mb-6 italic leading-relaxed text-sm sm:text-base font-medium">
                "{testimonial.text}"
              </p>

              <div className="flex items-center">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-10 sm:w-12 h-10 sm:h-12 rounded-full mr-3 sm:mr-4 border-2 border-primary object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base">{testimonial.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-xs sm:text-sm font-bold text-primary">{testimonial.amount}</p>
                </div>
              </div>

              <div className="absolute -top-2 -right-2 bg-primary text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold border-2 border-white">
                VERIFIED ✓
              </div>
              
              {/* Decorative elements */}
              {index === 0 && <div className="absolute -top-3 -left-3 w-6 h-6 bg-primary rounded-full animate-pulse"></div>}
              {index === 1 && <div className="absolute -bottom-3 -right-3 w-4 h-4 bg-primary rounded-full animate-bounce"></div>}
              {index === 2 && <div className="absolute -bottom-3 -left-3 w-5 h-5 bg-primary rounded-full animate-pulse"></div>}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-primary text-white p-4 sm:p-6 rounded-lg border-4 border-gray-900 max-w-2xl mx-auto relative">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              🔥 I HAVE DOZENS OF TESTIMONIALS LIKE THESE!
            </h3>
            <p className="text-base sm:text-lg font-bold">
              100% of our students report profit in the first month!
            </p>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-gray-900 rounded-full animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-gray-900 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
