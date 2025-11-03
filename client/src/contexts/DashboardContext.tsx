import React, { createContext, useContext, useState, ReactNode } from 'react';

interface DashboardContextType {
  activeModule: string;
  setActiveModule: (module: string) => void;
  dashboardStats: any;
  setDashboardStats: (stats: any) => void;
  refreshStats: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [activeModule, setActiveModule] = useState('dashboard');
  const [dashboardStats, setDashboardStats] = useState({});

  const refreshStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats');
      if (response.ok) {
        const stats = await response.json();
        setDashboardStats(stats);
      }
    } catch (error) {
      console.error('Failed to refresh stats:', error);
    }
  };

  return (
    <DashboardContext.Provider
      value={{
        activeModule,
        setActiveModule,
        dashboardStats,
        setDashboardStats,
        refreshStats,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}