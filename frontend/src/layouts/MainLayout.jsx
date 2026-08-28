import React from 'react';
import { Sidebar } from '../components/Sidebar.jsx';
import { Header } from '../components/Header.jsx';
import { AppBackground } from '../components/AppBackground.jsx';

export const MainLayout = ({ children, activeTab, onTabChange, theme, onSetTheme, user, data }) => {
  return (
    <div className="relative min-h-screen font-sans text-slate-900 dark:text-slate-100 flex flex-col md:flex-row antialiased selection:bg-sky-500 selection:text-white transition-colors duration-300">
      <AppBackground activeTab={activeTab} theme={theme} />
      
      <Sidebar
        activeTab={activeTab}
        onTabChange={onTabChange}
        theme={theme}
        onToggleTheme={() => onSetTheme(theme === 'dark' ? 'light' : 'dark')}
        user={user}
        data={data}
      />

      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-8">
        <Header
          activeTab={activeTab}
          user={user}
          theme={theme}
          onSetTheme={onSetTheme}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
