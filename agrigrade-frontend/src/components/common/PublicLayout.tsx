import React from 'react';
import { ToastContainer } from './Toast';
import { PublicHeader } from './PublicHeader';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAF7] text-[#142018]">
      <ToastContainer />
      <PublicHeader />
      <main className="flex-1 w-full">
        {children}
      </main>
    </div>
  );
};
