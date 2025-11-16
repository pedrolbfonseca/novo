import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/logo-new.png';
import { Button } from '@/components/ui/button';
import { Crown, Shield, User, Menu } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { CartDrawer } from './CartDrawer';

const Header = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUserName(session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'VIP Member');
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setUserName(session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'VIP Member');
      } else {
        setUserName(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleButtonClick = () => {
    if (userName) {
      navigate('/suppliers');
    } else {
      navigate('/auth');
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="absolute inset-0 bg-white/90"></div>
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-4 relative z-10">
        <div className="flex items-center justify-between gap-2">
          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-gray-900 hover:text-primary transition-colors font-semibold uppercase tracking-wider"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('pricing-section')}
              className="text-gray-900 hover:text-primary transition-colors font-semibold uppercase tracking-wider"
            >
              Buy Now
            </button>
            <button
              onClick={() => scrollToSection('support-section')}
              className="text-gray-900 hover:text-primary transition-colors font-semibold uppercase tracking-wider"
            >
              Support
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-900 hover:text-primary"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex-1 md:flex-initial"></div>

          {/* Cart */}
          <CartDrawer />

          {/* Login Button */}
          <Button
            onClick={handleButtonClick}
            className="bg-gradient-to-r from-primary to-primary/90 text-white font-bold uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-3 sm:px-4 md:px-6 text-xs sm:text-sm min-h-[44px] touch-manipulation"
          >
            {userName ? (
              <>
                <User className="w-4 h-4 mr-2" />
                {userName}
                <Crown className="w-4 h-4 ml-2" />
              </>
            ) : (
              <>
                <Shield className="w-4 h-4 mr-2" />
                Member Login
                <Crown className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <button
              onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMenuOpen(false); }}
              className="text-gray-900 hover:text-primary transition-colors font-semibold uppercase tracking-wider text-left"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('pricing-section')}
              className="text-gray-900 hover:text-primary transition-colors font-semibold uppercase tracking-wider text-left"
            >
              Buy Now
            </button>
            <button
              onClick={() => scrollToSection('support-section')}
              className="text-gray-900 hover:text-primary transition-colors font-semibold uppercase tracking-wider text-left"
            >
              Support
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
