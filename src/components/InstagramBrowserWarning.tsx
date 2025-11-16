import React, { useState, useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const InstagramBrowserWarning = () => {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Detect if user is on Instagram in-app browser
    const userAgent = navigator.userAgent || navigator.vendor;
    const isInstagram = userAgent.includes('Instagram');
    
    if (isInstagram && isMobile) {
      setIsVisible(true);
      
      // Auto-hide after 15 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 15000);
      
      return () => clearTimeout(timer);
    }
  }, [isMobile]);

  const handleOpenExternal = () => {
    // Copy current URL to clipboard and show instruction
    const url = window.location.href;
    
    // Try to open in external browser
    window.open(url, '_blank');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary/95 to-red-700/95 backdrop-blur-sm shadow-lg animate-fade-in">
      <div className="container mx-auto px-4 py-2 flex items-center justify-between gap-2">
        <button
          onClick={handleOpenExternal}
          className="flex-1 flex items-center justify-center gap-2 text-white text-sm font-medium hover:opacity-80 transition-opacity py-1"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Abrir no Navegador Externo</span>
        </button>
        <button
          onClick={() => setIsVisible(false)}
          className="text-white/80 hover:text-white transition-colors p-1"
          aria-label="Fechar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default InstagramBrowserWarning;
