
import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MessageCircle, Zap, Star } from 'lucide-react';
import torontoFaq from '@/assets/toronto-city-hall.jpg';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const FAQ = () => {
  const faqs = [
    {
      question: 'Do I need previous experience to start?',
      answer: 'No! Our system was created specifically for beginners. We start from the absolute basics and guide you step by step to your first CAD $3K-$5K monthly. No previous experience required!'
    },
    {
      question: 'How much money do I need to start?',
      answer: 'We recommend starting with CAD $50-$100 for your first order. This small investment can easily turn into CAD $800+ and keep growing from there. We teach strategies to minimize risks and maximize profits with small starting capital.'
    },
    {
      question: 'Are the suppliers really verified?',
      answer: 'Yes! We have over 120+ private suppliers that I personally use. Each supplier includes photos, reviews, quality ratings and prices. These are my private suppliers that I use for my own business - proven and tested!'
    },
    {
      question: 'How long to see the first results?',
      answer: 'We have students who transformed their $50 investment into $600+ in less than 1 week! The profit comes fast. If you follow the method with dedication, the profit comes quickly and consistently.'
    },
    {
      question: 'Will I have support if I have questions?',
      answer: 'Yes! Support from 9 AM to 8 PM, private Telegram group working strong every day + exclusive content in the community making it impossible not to make money with reselling + network with all resellers in the course. Incredible community!'
    }
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/message/S6XOEGXKTZM4K1', '_blank');
  };

  return (
    <section className="relative py-12 sm:py-24 overflow-hidden">
      <CrumpledPaperBackground variant="snow" />

      <div id="support-section" className="relative z-10 container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-effect px-6 py-3 rounded-full mb-6">
            <MessageCircle className="w-5 h-5 text-primary" />
            <span className="text-sm font-semibold text-primary">FREQUENTLY ASKED QUESTIONS</span>
          </div>
          
          <h2 className="text-section mb-6 font-black text-gray-900">
            <span className="text-primary">GOT QUESTIONS?</span><br />
            <span>WE'VE GOT ANSWERS</span>
          </h2>
          
          <p className="text-xl text-gray-600 font-semibold">
            Answers to the most common questions about our suppliers
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full mb-12">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="premium-card rounded-2xl mb-4 p-6 border-2 border-gray-200 hover:shadow-2xl transition-all duration-500"
            >
              <AccordionTrigger className="text-left font-black text-lg text-gray-900 hover:text-primary transition-colors duration-500">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pt-4 leading-relaxed font-medium">
                {faq.answer}
              </AccordionContent>
              
              {/* Decorative elements */}
              {index === 0 && <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-ping"></div>}
              {index === 2 && <div className="absolute -top-2 -left-2 w-3 h-3 bg-foreground rounded-full animate-bounce"></div>}
              {index === 4 && <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-primary rounded-full animate-ping"></div>}
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center">
          <div className="relative max-w-2xl mx-auto">
            {/* Glowing border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-primary/30 rounded-3xl blur opacity-30 animate-button-pulse-slow"></div>
            
            <div className="relative premium-card p-8 rounded-3xl border-2 border-gray-200">
              <div className="mb-6">
                <MessageCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-black text-gray-900 mb-4">
                  Still Have Questions?
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6 font-medium">
                  Our team is here to help! Get instant answers from our support team.
                </p>
              </div>

              <button
                onClick={handleWhatsAppClick}
                className="w-full md:w-auto bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-black py-4 px-8 rounded-xl transition-all duration-500 hover-scale-slow flex items-center justify-center gap-3 mx-auto text-lg shadow-lg"
              >
                <MessageCircle className="w-6 h-6 animate-bounce" />
                💬 WhatsApp Chat - INSTANT REPLY!
              </button>
              
              <p className="text-sm text-gray-600 mt-4 font-medium">
                ⚡ Usually reply within 5 minutes!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
};

export default FAQ;
