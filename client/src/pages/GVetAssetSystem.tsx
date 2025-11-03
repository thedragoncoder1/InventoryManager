import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Shield, 
  Building2, 
  Package, 
  BarChart3, 
  FileText, 
  Clock, 
  AlertCircle,
  Users,
  MapPin,
  Search,
  QrCode,
  Download,
  Upload,
  Settings,
  Bell,
  Eye,
  Lock,
  CheckCircle,
  XCircle,
  TrendingUp,
  Activity
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { Asset, InventoryItem } from '@shared/schema';
import { useToast } from '@/hooks/use-toast';

interface SecurityNoticeProps {
  onAccept: () => void;
}

const SecurityNotice: React.FC<SecurityNoticeProps> = ({ onAccept }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-lg w-full p-6 border-4 border-red-500">
        <div className="text-center mb-6">
          <div className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <Shield className="text-red-600 w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-red-800">🏛️ NOTIS KESELAMATAN SISTEM KERAJAAN</h2>
        </div>
        <div className="space-y-4 text-sm">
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
            onClick={onAccept}
            className="w-full bg-green-600 hover:bg-green-700"
          >
            Saya Faham dan Bersetuju
          </Button>
        </div>
      </div>
    </div>
  );
};

interface LoginFormProps {
  onLogin: (credentials: any) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    userId: '',
    password: '',
    department: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(credentials);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-green-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 w-20 h-20 bg-gradient-to-br from-blue-600 to-green-600 rounded-full flex items-center justify-center">
            <Building2 className="text-white w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">G-Vet Asset and iStor</h1>
          <p className="text-gray-600">Premium Government Portal</p>
          <div className="w-full h-2 bg-gradient-to-r from-red-500 via-white to-blue-800 rounded mt-2"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ID Pengguna
            </label>
            <Input
              type="text"
              value={credentials.userId}
              onChange={(e) => setCredentials({...credentials, userId: e.target.value})}
              placeholder="Masukkan ID pengguna"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kata Laluan
            </label>
            <Input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              placeholder="Masukkan kata laluan"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jabatan
            </label>
            <select 
              className="w-full p-2 border border-gray-300 rounded-md"
              value={credentials.department}
              onChange={(e) => setCredentials({...credentials, department: e.target.value})}
              required
            >
              <option value="">Pilih Jabatan</option>
              <option value="KEWPA">KEWPA - Kementerian Wang</option>
              <option value="KEWPS">KEWPS - Kementerian Stor</option>
              <option value="KEWAH">KEWAH - Kementerian Aset</option>
              <option value="IT">Jabatan IT</option>
            </select>
          </div>

          <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-green-600">
            <Lock className="w-4 h-4 mr-2" />
            Log Masuk Selamat
          </Button>
        </form>

        <div className="mt-6 text-center text-xs text-gray-500">
          <p>Sistem Pengurusan Aset Kerajaan Malaysia</p>
          <p>© 2024 - Semua Hak Terpelihara</p>
        </div>
      </div>
    </div>
  );
};

const GVetAssetSystem: React.FC = () => {
  const [showSecurityNotice, setShowSecurityNotice] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [activeModule, setActiveModule] = useState('dashboard');
  const [notifications, setNotifications] = useState<any[]>([]);
  const { toast } = useToast();

  const { data: assets } = useQuery<Asset[]>({
    queryKey: ["/api/assets"],
  });

  const { data: inventory } = useQuery<InventoryItem[]>({
    queryKey: ["/api/inventory"],
  });

  const handleSecurityAccept = () => {
    setShowSecurityNotice(false);
  };

  const handleLogin = (credentials: any) => {
    // Simulate login
    setUser({
      id: credentials.userId,
      department: credentials.department,
      role: 'admin',
      name: 'Pegawai Sistem'
    });
    setIsLoggedIn(true);

    // Add welcome notification
    setNotifications([{
      id: 1,
      type: 'success',
      title: 'Selamat Datang',
      message: `Berjaya log masuk ke sistem ${credentials.department}`,
      time: new Date().toLocaleTimeString()
    }]);

    toast({
      title: "Login Berjaya",
      description: `Selamat datang ke G-Vet Asset and iStor System`,
    });
  };

  const systemStats = {
    totalAssets: assets?.length || 0,
    totalInventory: inventory?.length || 0,
    activeUsers: 45,
    systemUptime: '99.9%',
    pendingApprovals: 12,
    criticalAlerts: 3
  };

  const quickActions = [
    { id: 'register-asset', title: 'Daftar Aset Baru', icon: Package, color: 'bg-blue-500' },
    { id: 'scan-qr', title: 'Imbas QR Code', icon: QrCode, color: 'bg-green-500' },
    { id: 'generate-report', title: 'Jana Laporan', icon: FileText, color: 'bg-purple-500' },
    { id: 'asset-movement', title: 'Pergerakan Aset', icon: Activity, color: 'bg-orange-500' },
    { id: 'inventory-check', title: 'Semak Inventori', icon: Search, color: 'bg-teal-500' },
    { id: 'maintenance', title: 'Penyelenggaraan', icon: Settings, color: 'bg-red-500' },
  ];

  const departmentModules = {
    KEWPA: [
      { name: 'Asset Registration', icon: Package, description: 'InfoT Asset Management' },
      { name: 'Asset Verification', icon: CheckCircle, description: 'Verify Asset Status' },
      { name: 'Asset Reports', icon: FileText, description: 'Generate Asset Reports' }
    ],
    KEWPS: [
      { name: 'Store Management', icon: Building2, description: 'iSTOR Inventory System' },
      { name: 'Stock Control', icon: BarChart3, description: 'Manage Stock Levels' },
      { name: 'Procurement', icon: Upload, description: 'Purchase Orders' }
    ],
    KEWAH: [
      { name: 'Asset Monitoring', icon: Eye, description: 'Real-time Asset Tracking' },
      { name: 'Maintenance Scheduling', icon: Clock, description: 'Preventive Maintenance' },
      { name: 'Compliance Audit', icon: Shield, description: 'Regulatory Compliance' }
    ]
  };

  if (showSecurityNotice) {
    return <SecurityNotice onAccept={handleSecurityAccept} />;
  }

  if (!isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Building2 className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">G-Vet Asset and iStor</h1>
                <p className="text-sm text-gray-500">{user.department} - Premium Portal</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Button variant="ghost" size="sm">
                  <Bell className="w-4 h-4" />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.department}</p>
                </div>
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Malaysia Flag Strip */}
        <div className="h-1 bg-gradient-to-r from-red-500 via-white to-blue-800"></div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* System Status Alert */}
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Sistem Beroperasi Normal</AlertTitle>
          <AlertDescription className="text-green-700">
            Semua sistem berfungsi dengan baik. Uptime: {systemStats.systemUptime} | Pengguna Aktif: {systemStats.activeUsers}
          </AlertDescription>
        </Alert>

        {/* Dashboard Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Jumlah Aset</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{systemStats.totalAssets}</div>
              <div className="flex items-center text-blue-100">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm">+12% dari bulan lalu</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Inventori Aktif</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{systemStats.totalInventory}</div>
              <div className="flex items-center text-green-100">
                <Package className="w-4 h-4 mr-1" />
                <span className="text-sm">Stok tersedia</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Kelulusan Tertangguh</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{systemStats.pendingApprovals}</div>
              <div className="flex items-center text-purple-100">
                <Clock className="w-4 h-4 mr-1" />
                <span className="text-sm">Memerlukan tindakan</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Amaran Kritikal</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{systemStats.criticalAlerts}</div>
              <div className="flex items-center text-orange-100">
                <AlertCircle className="w-4 h-4 mr-1" />
                <span className="text-sm">Perlu perhatian segera</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Tindakan Pantas</CardTitle>
            <CardDescription>Akses fungsi sistem yang kerap digunakan</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickActions.map((action) => (
                <Button
                  key={action.id}
                  variant="outline"
                  className="h-20 flex-col space-y-2 hover:shadow-lg transition-shadow"
                  onClick={() => toast({
                    title: action.title,
                    description: "Fungsi akan dilaksanakan",
                  })}
                >
                  <div className={`w-8 h-8 ${action.color} rounded-lg flex items-center justify-center`}>
                    <action.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-center">{action.title}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Department Specific Modules */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Modul {user.department}</CardTitle>
            <CardDescription>Fungsi khusus untuk jabatan anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {departmentModules[user.department as keyof typeof departmentModules]?.map((module, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <module.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{module.name}</CardTitle>
                        <CardDescription className="text-sm">{module.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* G-VET System Status */}
        <Card className="bg-gradient-to-br from-white to-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Shield className="w-5 h-5" />
              G-VET Asset (KEW.PA) & iStor (KEW.PS) System
            </CardTitle>
            <CardDescription>
              Unified Government Asset and Store Management Platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <span className="text-sm font-medium">Info-T Asset System</span>
                    <p className="text-xs text-gray-500">Pengurusan aset kerajaan</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">Tersambung</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <span className="text-sm font-medium">iStor Inventory System</span>
                    <p className="text-xs text-gray-500">Pengurusan inventori stor</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">Aktif</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <span className="text-sm font-medium">G-VET Asset & iSTOR Portal</span>
                    <p className="text-xs text-gray-500">Portal bersepadu</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 border-green-200">Online</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center gap-3">
                  <QrCode className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="text-sm font-medium">QR Code Integration</span>
                    <p className="text-xs text-gray-500">Penjana dan pengimbas QR</p>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800 border-blue-200">Siap</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity & System Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Aktiviti Terkini</CardTitle>
              <CardDescription>Log sistem dan aktiviti pengguna</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { action: 'Asset registered', user: 'Ahmad B.', time: '2 min ago', status: 'success' },
                  { action: 'Inventory updated', user: 'Siti M.', time: '5 min ago', status: 'success' },
                  { action: 'Maintenance scheduled', user: 'Rahman K.', time: '10 min ago', status: 'warning' },
                  { action: 'Report generated', user: 'Fatimah A.', time: '15 min ago', status: 'success' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        activity.status === 'success' ? 'bg-green-500' : 
                        activity.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}></div>
                      <div>
                        <p className="text-sm font-medium">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.user}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400">{activity.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pemberitahuan Sistem</CardTitle>
              <CardDescription>Makluman dan pengumuman penting</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications.length > 0 ? notifications.map((notification) => (
                  <Alert key={notification.id} className={
                    notification.type === 'success' ? 'border-green-200 bg-green-50' :
                    notification.type === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                    'border-red-200 bg-red-50'
                  }>
                    <AlertTitle>{notification.title}</AlertTitle>
                    <AlertDescription>{notification.message}</AlertDescription>
                  </Alert>
                )) : (
                  <p className="text-gray-500 text-center py-4">Tiada pemberitahuan baharu</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm">© 2024 G-Vet Asset and iStor System - Kerajaan Malaysia</p>
              <p className="text-xs text-gray-400">Semua Hak Terpelihara | Versi 2.0</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary">Selamat</Badge>
              <Badge variant="secondary">Diaudit</Badge>
              <Badge variant="secondary">Patuh ISO</Badge>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GVetAssetSystem;