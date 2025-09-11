import React from 'react';
import Header from './Header';
import Footer from './Footer';
import NoteWidget from '../UI/NoteWidget';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <NoteWidget />
    </div>
  );
};

export default Layout;