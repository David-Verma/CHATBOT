import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ToastProvider } from '../../context/ToastContext';
import { CommandPalette } from '../common/CommandPalette';

export const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleOpenPalette = () => setIsCommandPaletteOpen(true);
    window.addEventListener('nexa:open-command-palette', handleOpenPalette);
    return () => window.removeEventListener('nexa:open-command-palette', handleOpenPalette);
  }, []);

  return (
    <ToastProvider>
      <div className="min-h-screen nexa-app-bg flex overflow-hidden font-sans">
        {/* Collapsible / Responsive Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        {/* Main Content Viewport */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-64 h-screen overflow-hidden">
          <Header
            onToggleSidebar={() => setIsSidebarOpen(true)}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          />
          <main className="flex-1 overflow-y-auto relative nexa-app-bg flex flex-col">
            <Outlet />
          </main>
        </div>

        {/* Global Command Palette */}
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
        />
      </div>
    </ToastProvider>
  );
};
