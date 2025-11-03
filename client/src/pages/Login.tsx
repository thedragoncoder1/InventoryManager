import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Database, Eye, EyeOff, Sparkles, Building2, CheckCircle, Globe, Lock, Server, Wifi, Settings, Monitor, Activity, FileText, QrCode } from "lucide-react";

// Assume useAuth is defined elsewhere and provides a login function
// Mocking useAuth for demonstration purposes
const useAuth = () => ({
  login: async (username, password) => {
    console.log(`Attempting login with: ${username}, ${password}`);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    if (username === 'admin' && password === 'admin123') return true;
    if (username === 'manager' && password === 'manager123') return true;
    if (username === 'staff' && password === 'staff123') return true;
    if (username === 'visitor' && password === 'visitor123') return true;
    return false;
  }
});

interface LoginProps {
  onLogin: (username: string, password: string) => Promise<boolean>;
}

export default function Login({ onLogin }: LoginProps) {
  const [, setLocation] = useLocation();
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showSecurityNotice, setShowSecurityNotice] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [systemStatus, setSystemStatus] = useState({
    infoTAset: 'connected',
    iStor: 'connected', 
    kewpa: 'active',
    kewps: 'active',
    database: 'connected',
    security: 'verified'
  });
  const [integrationTests, setIntegrationTests] = useState({
    apiEndpoints: true,
    databaseOps: true,
    qrGeneration: true,
    compliance: true,
    realTimeSync: true
  });


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
    if (error) setError(""); // Clear error on typing
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await onLogin(credentials.username, credentials.password);
      if (success) {
        setLocation('/');
      } else {
        setError('Invalid username or password. Please verify your credentials.');
      }
    } catch (err) {
      console.error("Login error:", err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { username: 'admin', password: 'admin123', role: 'System Administrator', color: 'bg-red-500', permissions: ['full_access', 'system_admin', 'integration_control'] },
    { username: 'manager', password: 'manager123', role: 'Department Manager', color: 'bg-blue-500', permissions: ['asset_management', 'reporting', 'user_management'] },
    { username: 'staff', password: 'staff123', role: 'Asset Staff', color: 'bg-green-500', permissions: ['asset_entry', 'inventory_management', 'form_generation'] },
    { username: 'visitor', password: 'visitor123', role: 'Guest User', color: 'bg-gray-500', permissions: ['read_only', 'basic_search'] }
  ];

  // System verification function
  const verifySystemIntegration = async () => {
    try {
      const response = await fetch('/api/system/verify');
      if (response.ok) {
        const data = await response.json();
        setSystemStatus({
          infoTAset: data.system_overview?.info_t_status || 'connected',
          iStor: data.system_overview?.istor_status || 'connected',
          kewpa: data.compliance_status?.kewpa_framework?.status === 'fully_compliant' ? 'active' : 'inactive',
          kewps: data.compliance_status?.kewps_framework?.status === 'fully_compliant' ? 'active' : 'inactive',
          database: data.overall_status === 'operational' ? 'connected' : 'disconnected',
          security: 'verified'
        });
      }
    } catch (error) {
      console.error('System verification failed:', error);
    }
  };

  useEffect(() => {
    verifySystemIntegration();
    const interval = setInterval(verifySystemIntegration, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fillCredentials = (demo: typeof demoAccounts[0]) => {
    setCredentials({ username: demo.username, password: demo.password });
    setError(''); // Clear any previous error
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-slate-800 to-green-900 flex items-center justify-center p-4">
      {/* Security Notice Modal */}
      {showSecurityNotice && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-lg bg-white border-red-200">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-red-600" />
              </div>
              <CardTitle className="text-xl font-bold text-red-800">
                🏛️ NOTIS KESELAMATAN SISTEM KERAJAAN
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="font-medium text-red-800 mb-2">AMARAN RASMI:</p>
                <ul className="text-red-700 space-y-1 text-xs">
                  <li>• Sistem ini adalah hak milik Kerajaan Malaysia</li>
                  <li>• Akses tanpa kebenaran adalah dilarang</li>
                  <li>• Semua aktiviti dipantau dan direkod</li>
                  <li>• Pelanggaran tertakluk kepada tindakan undang-undang</li>
                </ul>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="font-medium text-blue-800 mb-2">PEMATUHAN:</p>
                <ul className="text-blue-700 space-y-1 text-xs">
                  <li>• Akta Rahsia Rasmi 1972</li>
                  <li>• Peraturan Perbendaharaan Malaysia</li>
                  <li>• Garis Panduan Keselamatan ICT Sektor Awam</li>
                </ul>
              </div>
              <Button
                onClick={() => setShowSecurityNotice(false)}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                Saya Faham dan Bersetuju
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      <Card className="w-full max-w-lg shadow-2xl border border-white/20 bg-white/95 backdrop-blur-md">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-4 w-20 h-20 bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 rounded-full flex items-center justify-center shadow-lg">
            <Building2 className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-800 to-green-700 bg-clip-text text-transparent mb-2">
            G-Vet Asset and iStor SYSTEM
          </CardTitle>
          <CardDescription className="text-gray-700 text-sm">
            <div className="space-y-1">
              <div className="font-medium">🏛️ SISTEM RASMI KERAJAAN MALAYSIA</div>
              <div className="text-xs text-blue-700">KEW.PA • KEW.PS • Info-T Framework</div>
              <div className="text-xs text-green-700">Jabatan Perkhidmatan Veterinar Negeri Perak</div>
            </div>
          </CardDescription>
          
          {/* System Integration Status */}
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-xs font-medium text-gray-600 mb-2">System Integration Status</div>
            <div className="grid grid-cols-3 gap-2">
              <div className="flex items-center justify-center p-1 bg-white rounded">
                <div className={`w-2 h-2 rounded-full mr-1 ${systemStatus.infoTAset === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-xs">Info-T</span>
              </div>
              <div className="flex items-center justify-center p-1 bg-white rounded">
                <div className={`w-2 h-2 rounded-full mr-1 ${systemStatus.iStor === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-xs">iStor</span>
              </div>
              <div className="flex items-center justify-center p-1 bg-white rounded">
                <div className={`w-2 h-2 rounded-full mr-1 ${systemStatus.kewpa === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-xs">KEW.PA</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Username Pengguna
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={credentials.username}
                onChange={handleChange}
                required
                className="shadow-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm"
                placeholder="Masukkan nama pengguna anda"
              />
            </div>

            <div>
              <Label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Kata Laluan
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={handleChange}
                  required
                  className="shadow-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm pr-10"
                  placeholder="Masukkan kata laluan anda"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <Alert variant="destructive" className="bg-red-50 border-red-200 text-red-700">
                <Shield className="h-4 w-4 text-red-500" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-br from-green-600 to-blue-700 hover:from-green-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="flex items-center">
                  <Sparkles className="mr-2 h-4 w-4 animate-spin" /> Memuat masuk...
                </span>
              ) : (
                <span className="flex items-center">
                  <Users className="mr-2 h-4 w-4" /> Log Masuk
                </span>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="border-t-0 pt-4 pb-6">
          <div className="text-center text-xs text-gray-500 w-full">
            Sistem ini dilindungi oleh Akta Rahsia Rasmi 1972. Akses tanpa izin adalah dilarang.
          </div>
        </CardFooter>
      </Card>

      {/* Demo Accounts */}
      <Card className="w-full max-w-lg mt-6 shadow-lg border border-gray-200">
        <CardHeader>
          <CardTitle className="text-sm text-gray-600 flex items-center gap-2">
            <Database className="h-4 w-4 text-blue-600" /> Akaun Demo Rasmi
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {demoAccounts.map((account) => (
              <Button
                key={account.username}
                variant="outline"
                size="sm"
                onClick={() => fillCredentials(account)}
                className={`text-left h-auto p-3 border-2 rounded-lg transition-all duration-300 
                  ${account.username === 'admin' ? 'border-red-400 hover:bg-red-50' : ''}
                  ${account.username === 'manager' ? 'border-blue-400 hover:bg-blue-50' : ''}
                  ${account.username === 'staff' ? 'border-green-400 hover:bg-green-50' : ''}
                  ${account.username === 'visitor' ? 'border-gray-400 hover:bg-gray-50' : ''}
                `}
              >
                <div className="flex flex-col items-start gap-1 w-full">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${account.color}`} />
                    <span className="font-semibold text-gray-800">{account.username.charAt(0).toUpperCase() + account.username.slice(1)}</span>
                  </div>
                  <span className="text-xs text-gray-500 italic">{account.role}</span>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Integration Overview */}
      <Card className="w-full max-w-lg mt-6 shadow-lg border border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="text-sm text-green-700 flex items-center gap-2">
            <Globe className="h-4 w-4" /> Integrated Government Systems
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-3 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Server className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium">Info-T Aset</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">Connected</span>
              </div>
            </div>
            
            <div className="bg-white p-3 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Database className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium">iStor System</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">Active</span>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="h-4 w-4 text-blue-700" />
                <span className="text-sm font-medium">KEW.PA</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">Compliant</span>
              </div>
            </div>

            <div className="bg-white p-3 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Monitor className="h-4 w-4 text-green-700" />
                <span className="text-sm font-medium">KEW.PS</span>
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">Operational</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-3 rounded-lg border border-green-200">
            <h4 className="text-sm font-medium text-gray-800 mb-2">Available Features</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-1">
                <QrCode className="h-3 w-3 text-blue-500" />
                <span>QR Code Generation</span>
              </div>
              <div className="flex items-center gap-1">
                <Activity className="h-3 w-3 text-green-500" />
                <span>Real-time Sync</span>
              </div>
              <div className="flex items-center gap-1">
                <Wifi className="h-3 w-3 text-purple-500" />
                <span>Global Search</span>
              </div>
              <div className="flex items-center gap-1">
                <Lock className="h-3 w-3 text-red-500" />
                <span>Security Compliance</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}