import React, { memo } from 'react';
import PremiumBackground from './PremiumBackground';
import Header from './Header';
import InstagramBrowserWarning from './InstagramBrowserWarning';

interface MainLayoutProps {
  children: React.ReactNode;
  showBackground?: boolean;
}

const MainLayout = memo(({ children, showBackground = true }: MainLayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-x-hidden">
      {showBackground && <PremiumBackground />}
      <InstagramBrowserWarning />
      <Header />
      <div className="relative z-20 w-full">
        {children}
      </div>
    </div>
  );
});

MainLayout.displayName = 'MainLayout';

export default MainLayout;
