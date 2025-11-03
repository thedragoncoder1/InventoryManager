import React, { useState, useEffect } from 'react'; // Added useState and useEffect based on the provided original code
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ui/theme-provider';
import { AutoUIAdjustProvider } from './components/layout/AutoUIAdjustProvider';
import { AuthProvider } from './contexts/AuthContext';
import { DashboardProvider } from './contexts/DashboardContext';
import { useAuth } from './hooks/useAuth';
import { Toaster } from './components/ui/toaster';

// Core Layout
import { MainLayout } from './components/layout/MainLayout';

// Authentication
import Login from './pages/Login';

// Core Dashboards
import UnifiedDashboard from './pages/UnifiedDashboard';
import KEWPADashboard from './pages/KEWPADashboard';
import KEWPSDashboard from './pages/KEWPSDashboard';

// KEW.PA Modules
import AssetRegistrationKEWPA from './pages/AssetRegistrationKEWPA';
// Original imports for KEW.PA modules were slightly different, adjusted to match the provided changes snippet format
import AssetInspection from "@/pages/AssetInspection"; // Adjusted path based on changes
import AssetMaintenance from "@/pages/AssetMaintenance"; // Adjusted path based on changes
import AssetManagement from "@/pages/AssetManagement"; // Added based on changes
import AssetMovement from "@/pages/AssetMovement"; // Adjusted path based on changes
import AssetVerification from './pages/AssetVerification';
import AssetSearch from './pages/AssetSearch';

// KEW.PS Modules
import StoreManagementKEWPS from './pages/StoreManagementKEWPS';
import InventoryManagement from './pages/InventoryManagement';

// Integration Modules
import InfoTAsetIntegration from './pages/InfoTAsetIntegration';
import FormsIntegration from './pages/FormsIntegration';

// Enhanced Form System Routes (Added based on changes)
import FormTemplates from "@/pages/FormTemplates";
import UnifiedFormWorkflow from "@/pages/UnifiedFormWorkflow";

// Administration
import ITAdminPanel from './pages/ITAdminPanel';
import AdminControl from './pages/AdminControl';

// Advanced Features
import AdvancedSearch from './pages/AdvancedSearch';
import FileManager from './components/admin/FileManager';

// Theme Customization
import ThemeCustomization from './pages/ThemeCustomization';

// Shared Modules
import Assets from './pages/Assets';
import Inventory from './pages/Inventory';
import Suppliers from './pages/Suppliers';
import ReportsAnalytics from './pages/ReportsAnalytics';

// Visitor Access
import VisitorDashboard from './pages/VisitorDashboard';

// Added GVetAssetSystem import based on changes
import GVetAssetSystem from "./pages/GVetAssetSystem";
import ComprehensiveAssetInventorySystem from "./pages/ComprehensiveAssetInventorySystem";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [colorScheme, setColorScheme] = useState({
    primary: '#1e40af', // Government blue
    accent: '#059669'   // Government green
  });

  return (
    <Router>
      <ThemeProvider defaultTheme="light" storageKey="gvet-government-theme">
        <AutoUIAdjustProvider>
          <AuthProvider>
            <DashboardProvider>
              <div className={`min-h-screen transition-colors duration-300 ${
                darkMode ? 'dark bg-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-green-50/20'
              }`}>
                {/* Government Header Banner */}
                <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-1 px-4">
                  <div className="container mx-auto flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <span className="font-medium">🏛️ KERAJAAN MALAYSIA</span>
                      <span>•</span>
                      <span>JABATAN PERKHIDMATAN VETERINAR NEGERI PERAK</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span>🔒 SISTEM RASMI KERAJAAN</span>
                    </div>
                  </div>
                </div>

                <div className="custom-scrollbar">
                  <Routes>
                    {/* Authentication */}
                    <Route path="/login" element={<Login />} />

                    {/* Main Application Routes */}
                    <Route path="/" element={<MainLayout />}>
                      {/* Core Dashboards */}
                      <Route index element={<UnifiedDashboard />} />
                      <Route path="dashboard" element={<UnifiedDashboard />} />

                      {/* KEW.PA Framework Routes */}
                      <Route path="kewpa" element={<KEWPADashboard />} />
                      <Route path="asset-registration-kewpa" element={<AssetRegistrationKEWPA />} />
                      {/* KEW.PA asset routes adjusted based on the changes snippet */}
                      <Route path="/asset-inspection" element={<AssetInspection />} />
                      <Route path="/asset-maintenance" element={<AssetMaintenance />} />
                      <Route path="/asset-management" element={<AssetManagement />} />
                      <Route path="/asset-movement" element={<AssetMovement />} />
                      <Route path="asset-verification" element={<AssetVerification />} />
                      <Route path="asset-search" element={<AssetSearch />} />

                      {/* KEW.PS Framework Routes */}
                      <Route path="kewps" element={<KEWPSDashboard />} />
                      <Route path="store-management-kewps" element={<StoreManagementKEWPS />} />
                      <Route path="inventory-management" element={<InventoryManagement />} />

                      {/* Integration Routes */}
                      <Route path="info-t-integration" element={<InfoTAsetIntegration />} />
                      <Route path="forms-integration" element={<FormsIntegration />} />

                      {/* Enhanced Form System Routes (Added based on changes) */}
                      <Route path="/form-templates" element={<FormTemplates />} />
                      <Route path="/form-workflow" element={<UnifiedFormWorkflow />} />

                      {/* Shared System Routes */}
                      <Route path="assets" element={<Assets />} />
                      <Route path="inventory" element={<Inventory />} />
                      <Route path="suppliers" element={<Suppliers />} />
                      <Route path="reports" element={<ReportsAnalytics />} />

                      {/* Added GVetAssetSystem route based on changes */}
                      <Route path="/gvet-system" element={<GVetAssetSystem />} />
                      
                      {/* Comprehensive Asset Inventory System */}
                      <Route path="/comprehensive-asset-system" element={<ComprehensiveAssetInventorySystem />} />

                      {/* Advanced Features Routes */}
                      <Route path="advanced-search" element={<AdvancedSearch />} />
                      <Route path="file-manager" element={<FileManager />} />

                      {/* Administration Routes (Admin Only) */}
                      <Route path="admin" element={<AdminControl />} />
                      <Route path="it-admin" element={<ITAdminPanel />} />

                      {/* Theme Customization */}
                      <Route path="theme-studio" element={<ThemeCustomization />} />

                      {/* Visitor Routes */}
                      <Route path="visitor" element={<VisitorDashboard />} />
                    </Route>
                  </Routes>
                </div>

                {/* Government Footer */}
                <footer className="bg-slate-800 text-white py-6 mt-auto">
                  <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                      <div>
                        <h3 className="font-semibold mb-2 text-blue-300">G-Vet Asset and iStor SYSTEM</h3>
                        <p className="text-slate-300">Sistem Pengurusan Aset & Stor Kerajaan</p>
                        <p className="text-slate-300">KEW.PA • KEW.PS • Info-T</p>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-green-300">Jabatan Perkhidmatan Veterinar</h3>
                        <p className="text-slate-300">Negeri Perak Darul Ridzuan</p>
                        <p className="text-slate-300">Kementerian Pertanian dan Keterjaminan Makanan</p>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2 text-amber-300">Pematuhan Kerajaan</h3>
                        <p className="text-slate-300">🏛️ Piawaian Perbendaharaan Malaysia</p>
                        <p className="text-slate-300">📋 Kepatuhan KEW.PA & KEW.PS</p>
                      </div>
                    </div>
                    <div className="border-t border-slate-700 mt-4 pt-4 text-center text-slate-400 text-xs">
                      <p>© 2025 Jabatan Perkhidmatan Veterinar Negeri Perak. Hak Cipta Terpelihara.</p>
                      <p>Sistem ini mematuhi Akta Rahsia Rasmi 1972 dan Peraturan-Peraturan Perbendaharaan Malaysia.</p>
                    </div>
                  </div>
                </footer>
              </div>
              <Toaster />
            </DashboardProvider>
          </AuthProvider>
        </AutoUIAdjustProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;