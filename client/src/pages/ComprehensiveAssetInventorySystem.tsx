
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Progress } from '../components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { 
  Package, 
  FileText, 
  CheckCircle, 
  Clock, 
  User, 
  Truck, 
  AlertTriangle,
  ArrowRight,
  Download,
  Upload,
  Eye,
  Edit,
  Search,
  Filter,
  Plus,
  Settings,
  Database,
  QrCode,
  Building2,
  Calendar,
  MapPin,
  DollarSign,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  Share2,
  Archive,
  RefreshCw,
  Printer,
  Save,
  X,
  Check,
  AlertCircle,
  Users,
  BarChart3,
  Activity,
  Clipboard,
  Wrench
} from 'lucide-react';

interface Asset {
  id: string;
  assetCode: string;
  nationalCode: string;
  description: string;
  category: 'capital' | 'low-value' | 'consumable';
  originalPrice: number;
  currentValue: number;
  acquisitionDate: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor' | 'damaged';
  location: string;
  custodian: string;
  department: string;
  supplier: string;
  warrantyExpiry?: string;
  lastInspection?: string;
  maintenanceSchedule?: string;
  qrCode: string;
  status: 'active' | 'maintenance' | 'disposed' | 'missing' | 'transferred';
  kewpaReference?: string;
  specifications?: string;
  serialNumber?: string;
  brand?: string;
  model?: string;
}

interface InventoryItem {
  id: string;
  stockCode: string;
  description: string;
  category: string;
  unitOfMeasure: string;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  unitPrice: number;
  totalValue: number;
  location: string;
  expiryDate?: string;
  lastReceived: string;
  lastIssued?: string;
  status: 'available' | 'low-stock' | 'out-of-stock' | 'expired';
  kewpsReference?: string;
  supplier?: string;
  batchNumber?: string;
}

interface KEWPAForm {
  id: string;
  formCode: string;
  formTitle: string;
  formTitleMalay: string;
  description: string;
  status: 'draft' | 'pending' | 'approved' | 'completed';
  createdBy: string;
  createdDate: string;
  relatedAssets: string[];
  workflowStage: string;
  approvalRequired: boolean;
}

interface KEWPSForm {
  id: string;
  formCode: string;
  formTitle: string;
  formTitleMalay: string;
  description: string;
  status: 'draft' | 'pending' | 'approved' | 'completed';
  createdBy: string;
  createdDate: string;
  relatedItems: string[];
  workflowStage: string;
  approvalRequired: boolean;
}

export default function ComprehensiveAssetInventorySystem() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [assets, setAssets] = useState<Asset[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [kewpaForms, setKewpaForms] = useState<KEWPAForm[]>([]);
  const [kewpsForms, setKewpsForms] = useState<KEWPSForm[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAssetForm, setShowAssetForm] = useState(false);
  const [showInventoryForm, setShowInventoryForm] = useState(false);

  // Initialize with comprehensive sample data
  useEffect(() => {
    // Sample Assets Data based on PDF specifications
    const sampleAssets: Asset[] = [
      {
        id: '1',
        assetCode: 'PA-001-2024',
        nationalCode: '5610170300000001',
        description: 'Komputer Desktop Dell OptiPlex 7090',
        category: 'capital',
        originalPrice: 2800.00,
        currentValue: 2100.00,
        acquisitionDate: '2024-01-15',
        condition: 'good',
        location: 'Bilik IT, Aras 2',
        custodian: 'Ahmad bin Hassan',
        department: 'Jabatan Perkhidmatan Veterinar',
        supplier: 'Dell Malaysia Sdn Bhd',
        warrantyExpiry: '2027-01-15',
        lastInspection: '2024-06-15',
        maintenanceSchedule: '2024-12-15',
        qrCode: 'QR-PA001-2024',
        status: 'active',
        kewpaReference: 'KEW.PA-2',
        specifications: 'Intel i7, 16GB RAM, 512GB SSD',
        serialNumber: 'DL001234567',
        brand: 'Dell',
        model: 'OptiPlex 7090'
      },
      {
        id: '2',
        assetCode: 'PA-002-2024',
        nationalCode: '5620170300000002',
        description: 'Meja Tulis Kayu Eksekutif',
        category: 'capital',
        originalPrice: 1500.00,
        currentValue: 1200.00,
        acquisitionDate: '2024-02-20',
        condition: 'excellent',
        location: 'Pejabat Pengarah',
        custodian: 'Dato\' Siti Nurhaliza',
        department: 'Pengurusan Atasan',
        supplier: 'Syarikat Perabot Mewah Sdn Bhd',
        lastInspection: '2024-07-01',
        qrCode: 'QR-PA002-2024',
        status: 'active',
        kewpaReference: 'KEW.PA-2',
        specifications: '180cm x 90cm, Kayu Jati',
        brand: 'Executive Plus',
        model: 'EX-1800'
      },
      {
        id: '3',
        assetCode: 'LV-001-2024',
        nationalCode: '5630170300000003',
        description: 'Kerusi Pejabat Ergonomik',
        category: 'low-value',
        originalPrice: 450.00,
        currentValue: 300.00,
        acquisitionDate: '2024-03-10',
        condition: 'fair',
        location: 'Ruang Terbuka Aras 1',
        custodian: 'Muhammad Farid',
        department: 'Pentadbiran Am',
        supplier: 'Office Furniture Mall',
        lastInspection: '2024-06-30',
        qrCode: 'QR-LV001-2024',
        status: 'maintenance',
        kewpaReference: 'KEW.PA-3',
        specifications: 'Roda 5, Boleh laras tinggi',
        brand: 'Comfort Plus',
        model: 'CP-450'
      }
    ];

    // Sample Inventory Items based on PDF specifications
    const sampleInventory: InventoryItem[] = [
      {
        id: '1',
        stockCode: 'ST-A4-001',
        description: 'Kertas A4 80gsm White',
        category: 'Alat Tulis Pejabat',
        unitOfMeasure: 'Rim',
        currentStock: 150,
        minimumStock: 50,
        maximumStock: 300,
        unitPrice: 12.50,
        totalValue: 1875.00,
        location: 'Stor Utama A',
        lastReceived: '2024-06-15',
        lastIssued: '2024-07-01',
        status: 'available',
        kewpsReference: 'KEW.PS-1',
        supplier: 'Paperline Malaysia',
        batchNumber: 'PL240615'
      },
      {
        id: '2',
        stockCode: 'ST-IT-002',
        description: 'Toner Cartridge HP CF244A',
        category: 'Bekalan IT',
        unitOfMeasure: 'Unit',
        currentStock: 5,
        minimumStock: 10,
        maximumStock: 50,
        unitPrice: 385.00,
        totalValue: 1925.00,
        location: 'Stor IT',
        expiryDate: '2026-12-31',
        lastReceived: '2024-05-20',
        status: 'low-stock',
        kewpsReference: 'KEW.PS-1',
        supplier: 'HP Malaysia',
        batchNumber: 'HP240520'
      },
      {
        id: '3',
        stockCode: 'ST-CL-003',
        description: 'Pembersih Permukaan Dettol',
        category: 'Bekalan Pembersihan',
        unitOfMeasure: 'Botol',
        currentStock: 0,
        minimumStock: 20,
        maximumStock: 100,
        unitPrice: 8.90,
        totalValue: 0.00,
        location: 'Stor Pembersihan',
        expiryDate: '2025-03-15',
        lastReceived: '2024-01-10',
        status: 'out-of-stock',
        kewpsReference: 'KEW.PS-1',
        supplier: 'Dettol Malaysia',
        batchNumber: 'DT240110'
      }
    ];

    // Sample KEW.PA Forms
    const sampleKEWPAForms: KEWPAForm[] = [
      {
        id: '1',
        formCode: 'KEW.PA-1',
        formTitle: 'Asset Reception Form',
        formTitleMalay: 'Borang Penerimaan Aset',
        description: 'Form for receiving new assets from suppliers',
        status: 'pending',
        createdBy: 'Ahmad Zakaria',
        createdDate: '2024-07-10',
        relatedAssets: ['PA-001-2024'],
        workflowStage: 'verification',
        approvalRequired: true
      },
      {
        id: '2',
        formCode: 'KEW.PA-2',
        formTitle: 'Capital Asset Registry',
        formTitleMalay: 'Daftar Harta Modal',
        description: 'Registry for capital assets worth RM2,000 and above',
        status: 'completed',
        createdBy: 'Siti Fatimah',
        createdDate: '2024-07-05',
        relatedAssets: ['PA-001-2024', 'PA-002-2024'],
        workflowStage: 'approved',
        approvalRequired: true
      },
      {
        id: '3',
        formCode: 'KEW.PA-11',
        formTitle: 'Asset Inspection Report',
        formTitleMalay: 'Laporan Pemeriksaan Aset',
        description: 'Annual physical inspection of assets',
        status: 'draft',
        createdBy: 'Roslan Abdullah',
        createdDate: '2024-07-12',
        relatedAssets: ['PA-001-2024', 'PA-002-2024', 'LV-001-2024'],
        workflowStage: 'preparation',
        approvalRequired: true
      }
    ];

    // Sample KEW.PS Forms
    const sampleKEWPSForms: KEWPSForm[] = [
      {
        id: '1',
        formCode: 'KEW.PS-1',
        formTitle: 'Store Receipt Voucher',
        formTitleMalay: 'Baucar Penerimaan Stor',
        description: 'Form for receiving inventory items into store',
        status: 'approved',
        createdBy: 'Noor Azira',
        createdDate: '2024-07-08',
        relatedItems: ['ST-A4-001', 'ST-IT-002'],
        workflowStage: 'completed',
        approvalRequired: true
      },
      {
        id: '2',
        formCode: 'KEW.PS-3',
        formTitle: 'Store Issue Voucher',
        formTitleMalay: 'Baucar Pengeluaran Stor',
        description: 'Form for issuing inventory items from store',
        status: 'pending',
        createdBy: 'Hafiz Rahman',
        createdDate: '2024-07-11',
        relatedItems: ['ST-A4-001'],
        workflowStage: 'approval',
        approvalRequired: true
      },
      {
        id: '3',
        formCode: 'KEW.PS-7',
        formTitle: 'Stock Taking Sheet',
        formTitleMalay: 'Lembaran Kira Stok',
        description: 'Physical stock count verification form',
        status: 'draft',
        createdBy: 'Marina Hassan',
        createdDate: '2024-07-13',
        relatedItems: ['ST-A4-001', 'ST-IT-002', 'ST-CL-003'],
        workflowStage: 'preparation',
        approvalRequired: true
      }
    ];

    setAssets(sampleAssets);
    setInventory(sampleInventory);
    setKewpaForms(sampleKEWPAForms);
    setKewpsForms(sampleKEWPSForms);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'available':
      case 'completed':
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'maintenance':
      case 'pending':
      case 'low-stock':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'draft':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'disposed':
      case 'missing':
      case 'out-of-stock':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'expired':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const totalAssetValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
  const totalInventoryValue = inventory.reduce((sum, item) => sum + item.totalValue, 0);
  const pendingForms = [...kewpaForms, ...kewpsForms].filter(f => f.status === 'pending').length;
  const completedForms = [...kewpaForms, ...kewpsForms].filter(f => f.status === 'completed').length;

  const KEWPAFormTemplates = [
    { code: 'KEW.PA-1', title: 'Borang Penerimaan Aset', description: 'Asset reception from suppliers' },
    { code: 'KEW.PA-2', title: 'Daftar Harta Modal', description: 'Capital asset registry (≥RM2,000)' },
    { code: 'KEW.PA-3', title: 'Daftar Aset Bernilai Rendah', description: 'Low-value asset registry (<RM2,000)' },
    { code: 'KEW.PA-4', title: 'Senarai Daftar Harta Modal', description: 'Capital asset listing' },
    { code: 'KEW.PA-5', title: 'Senarai Daftar Aset Bernilai Rendah', description: 'Low-value asset listing' },
    { code: 'KEW.PA-6', title: 'Buku Daftar Pergerakan Aset', description: 'Asset movement register' },
    { code: 'KEW.PA-7', title: 'Senarai Aset Di Lokasi', description: 'Asset location listing' },
    { code: 'KEW.PA-8', title: 'Laporan Tahunan Aset', description: 'Annual asset report' },
    { code: 'KEW.PA-9', title: 'Borang Aduan Kerosakan', description: 'Asset damage complaint form' },
    { code: 'KEW.PA-10', title: 'Laporan Pemeriksaan Harta Modal', description: 'Capital asset inspection report' },
    { code: 'KEW.PA-11', title: 'Laporan Pemeriksaan Aset Bernilai Rendah', description: 'Low-value asset inspection report' },
    { code: 'KEW.PA-12', title: 'Sijil Tahunan Pemeriksaan', description: 'Annual inspection certificate' }
  ];

  const KEWPSFormTemplates = [
    { code: 'KEW.PS-1', title: 'Baucar Penerimaan Stor', description: 'Store receipt voucher' },
    { code: 'KEW.PS-2', title: 'Laporan Penerimaan Stor', description: 'Store receipt report' },
    { code: 'KEW.PS-3', title: 'Baucar Pengeluaran Stor', description: 'Store issue voucher' },
    { code: 'KEW.PS-4', title: 'Laporan Pengeluaran Stor', description: 'Store issue report' },
    { code: 'KEW.PS-5', title: 'Kad Stok', description: 'Stock card' },
    { code: 'KEW.PS-6', title: 'Daftar Stok', description: 'Stock register' },
    { code: 'KEW.PS-7', title: 'Lembaran Kira Stok', description: 'Stock taking sheet' },
    { code: 'KEW.PS-8', title: 'Laporan Kira Stok', description: 'Stock taking report' },
    { code: 'KEW.PS-9', title: 'Laporan Susut Nilai', description: 'Depreciation report' },
    { code: 'KEW.PS-10', title: 'Laporan Tahunan Stor', description: 'Annual store report' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header with Government Branding */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-l-blue-600">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-gray-900">Sistem Pengurusan Aset & Inventori</h1>
                  <p className="text-gray-600 text-lg">Asset & Inventory Management System</p>
                  <div className="flex items-center gap-4 mt-2">
                    <Badge variant="outline" className="text-blue-600 border-blue-600 bg-blue-50">
                      <Shield className="w-3 h-3 mr-1" />
                      KEW.PA Compliant
                    </Badge>
                    <Badge variant="outline" className="text-green-600 border-green-600 bg-green-50">
                      <Database className="w-3 h-3 mr-1" />
                      KEW.PS Integrated
                    </Badge>
                    <Badge variant="outline" className="text-purple-600 border-purple-600 bg-purple-50">
                      <Zap className="w-3 h-3 mr-1" />
                      Info-T Ready
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Quick Add
                </Button>
              </div>
            </div>

            {/* Malaysian Government Banner */}
            <div className="bg-gradient-to-r from-red-600 via-white to-blue-800 h-2 rounded-full mb-4"></div>
            <div className="text-center">
              <p className="text-sm text-gray-600">🏛️ Jabatan Perkhidmatan Veterinar Negeri Perak</p>
              <p className="text-xs text-gray-500">Kementerian Pertanian dan Keterjaminan Makanan Malaysia</p>
            </div>
          </div>
        </div>

        {/* Key Performance Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-l-4 border-l-green-500 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-700">Jumlah Nilai Aset</p>
                  <p className="text-2xl font-bold text-green-800">
                    RM{totalAssetValue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-green-600 mt-1">{assets.length} aset aktif</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700">Nilai Inventori</p>
                  <p className="text-2xl font-bold text-blue-800">
                    RM{totalInventoryValue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-xs text-blue-600 mt-1">{inventory.length} item stor</p>
                </div>
                <Database className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500 bg-gradient-to-r from-orange-50 to-amber-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-700">Borang Tertangguh</p>
                  <p className="text-2xl font-bold text-orange-800">{pendingForms}</p>
                  <p className="text-xs text-orange-600 mt-1">Menunggu kelulusan</p>
                </div>
                <Clock className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500 bg-gradient-to-r from-purple-50 to-violet-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-700">Borang Selesai</p>
                  <p className="text-2xl font-bold text-purple-800">{completedForms}</p>
                  <p className="text-xs text-purple-600 mt-1">Bulan ini</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 bg-white rounded-lg shadow-sm">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="assets" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Aset (KEW.PA)
            </TabsTrigger>
            <TabsTrigger value="inventory" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Inventori (KEW.PS)
            </TabsTrigger>
            <TabsTrigger value="kewpa-forms" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Borang KEW.PA
            </TabsTrigger>
            <TabsTrigger value="kewps-forms" className="flex items-center gap-2">
              <Clipboard className="w-4 h-4" />
              Borang KEW.PS
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Laporan
            </TabsTrigger>
            <TabsTrigger value="integration" className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Integrasi
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* System Status */}
              <Card className="bg-gradient-to-br from-white to-blue-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Shield className="w-5 h-5" />
                    Status Sistem
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium">Sambungan Info-T</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">Tersambung</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium">Integrasi iStor</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">Aktif</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium">Borang Digital</span>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">Berfungsi</Badge>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3">
                        <QrCode className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium">Penjana QR Code</span>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800 border-blue-200">Siap</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="bg-gradient-to-br from-white to-purple-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-700">
                    <Activity className="w-5 h-5" />
                    Aktiviti Terkini
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Pemeriksaan aset selesai</p>
                        <p className="text-xs text-gray-500">KEW.PA-11 - Komputer pejabat IT</p>
                      </div>
                      <span className="text-xs text-gray-500">2j lalu</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <Package className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Aset baharu didaftarkan</p>
                        <p className="text-xs text-gray-500">KEW.PA-1 - Perabot pejabat</p>
                      </div>
                      <span className="text-xs text-gray-500">5j lalu</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Amaran stok rendah</p>
                        <p className="text-xs text-gray-500">Toner cartridge di bawah paras minimum</p>
                      </div>
                      <span className="text-xs text-gray-500">1h lalu</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
                      <FileText className="w-5 h-5 text-purple-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Laporan dijana</p>
                        <p className="text-xs text-gray-500">KEW.PS-8 - Kira stok bulanan</p>
                      </div>
                      <span className="text-xs text-gray-500">3h lalu</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-r from-indigo-50 to-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-indigo-700">
                  <Zap className="w-5 h-5" />
                  Tindakan Pantas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex-col gap-2 bg-blue-50 border-blue-200 hover:bg-blue-100"
                    onClick={() => setShowAssetForm(true)}
                  >
                    <Package className="w-6 h-6 text-blue-600" />
                    <span className="text-sm text-blue-700">Daftar Aset</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-20 flex-col gap-2 bg-green-50 border-green-200 hover:bg-green-100"
                    onClick={() => setShowInventoryForm(true)}
                  >
                    <Database className="w-6 h-6 text-green-600" />
                    <span className="text-sm text-green-700">Terima Stor</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-purple-50 border-purple-200 hover:bg-purple-100">
                    <QrCode className="w-6 h-6 text-purple-600" />
                    <span className="text-sm text-purple-700">Imbas QR</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-orange-50 border-orange-200 hover:bg-orange-100">
                    <FileText className="w-6 h-6 text-orange-600" />
                    <span className="text-sm text-orange-700">Jana Laporan</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-teal-50 border-teal-200 hover:bg-teal-100">
                    <Activity className="w-6 h-6 text-teal-600" />
                    <span className="text-sm text-teal-700">Pindah Aset</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2 bg-red-50 border-red-200 hover:bg-red-100">
                    <Wrench className="w-6 h-6 text-red-600" />
                    <span className="text-sm text-red-700">Maintenance</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assets Tab (KEW.PA) */}
          <TabsContent value="assets" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Pengurusan Aset (KEW.PA)</h2>
                <p className="text-gray-600">Sistem pengurusan aset kerajaan mengikut garis panduan KEW.PA</p>
              </div>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    placeholder="Cari aset..." 
                    className="pl-10 w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Kategori</SelectItem>
                    <SelectItem value="capital">Harta Modal</SelectItem>
                    <SelectItem value="low-value">Bernilai Rendah</SelectItem>
                    <SelectItem value="consumable">Habis Pakai</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah Aset
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {assets.map((asset) => (
                <Card key={asset.id} className="hover:shadow-lg transition-shadow bg-gradient-to-r from-white to-blue-50">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg text-gray-900">{asset.assetCode}</h3>
                          <Badge className={getStatusColor(asset.status)}>
                            {asset.status.toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700">
                            {asset.category === 'capital' ? 'Harta Modal' : 
                             asset.category === 'low-value' ? 'Bernilai Rendah' : 'Habis Pakai'}
                          </Badge>
                          {asset.kewpaReference && (
                            <Badge variant="outline" className="bg-purple-50 border-purple-200 text-purple-700">
                              {asset.kewpaReference}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Penerangan:</span>
                            <p className="font-medium text-gray-800">{asset.description}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Nilai Semasa:</span>
                            <p className="font-medium text-green-600">
                              RM{asset.currentValue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Lokasi:</span>
                            <p className="font-medium text-gray-800">{asset.location}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Penjaga:</span>
                            <p className="font-medium text-gray-800">{asset.custodian}</p>
                          </div>
                        </div>

                        {asset.specifications && (
                          <div className="text-sm">
                            <span className="text-gray-500">Spesifikasi:</span>
                            <p className="font-medium text-gray-700">{asset.specifications}</p>
                          </div>
                        )}

                        {asset.lastInspection && (
                          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                            Pemeriksaan Terakhir: {new Date(asset.lastInspection).toLocaleDateString('ms-MY')}
                            {asset.maintenanceSchedule && (
                              <span> | Penyelenggaraan Seterusnya: {new Date(asset.maintenanceSchedule).toLocaleDateString('ms-MY')}</span>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="bg-yellow-50 border-yellow-200 hover:bg-yellow-100">
                          <QrCode className="w-4 h-4 text-yellow-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-blue-50 border-blue-200 hover:bg-blue-100">
                          <Eye className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-green-50 border-green-200 hover:bg-green-100">
                          <Edit className="w-4 h-4 text-green-600" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Inventory Tab (KEW.PS) */}
          <TabsContent value="inventory" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Inventori Stor (KEW.PS)</h2>
                <p className="text-gray-600">Sistem pengurusan stor mengikut garis panduan KEW.PS</p>
              </div>
              <Button className="bg-gradient-to-r from-green-600 to-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Tambah Item Stor
              </Button>
            </div>

            <div className="grid gap-4">
              {inventory.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow bg-gradient-to-r from-white to-green-50">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg text-gray-900">{item.stockCode}</h3>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700">
                            {item.category}
                          </Badge>
                          {item.kewpsReference && (
                            <Badge variant="outline" className="bg-purple-50 border-purple-200 text-purple-700">
                              {item.kewpsReference}
                            </Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Penerangan:</span>
                            <p className="font-medium text-gray-800">{item.description}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Stok Semasa:</span>
                            <p className="font-medium text-blue-600">
                              {item.currentStock} {item.unitOfMeasure}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Harga Unit:</span>
                            <p className="font-medium text-green-600">
                              RM{item.unitPrice.toFixed(2)}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Jumlah Nilai:</span>
                            <p className="font-medium text-green-600">
                              RM{item.totalValue.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        {/* Stock Level Indicator */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-gray-600">
                            <span>Paras Stok</span>
                            <span>{item.currentStock} / {item.maximumStock}</span>
                          </div>
                          <Progress 
                            value={(item.currentStock / item.maximumStock) * 100} 
                            className="h-2"
                          />
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Minimum: {item.minimumStock}</span>
                            <span>Maksimum: {item.maximumStock}</span>
                          </div>
                        </div>

                        {item.expiryDate && (
                          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                            Tarikh Luput: {new Date(item.expiryDate).toLocaleDateString('ms-MY')}
                            {item.batchNumber && <span> | Batch: {item.batchNumber}</span>}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="bg-blue-50 border-blue-200 hover:bg-blue-100">
                          <Share2 className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-green-50 border-green-200 hover:bg-green-100">
                          <Eye className="w-4 h-4 text-green-600" />
                        </Button>
                        <Button variant="outline" size="sm" className="bg-orange-50 border-orange-200 hover:bg-orange-100">
                          <Edit className="w-4 h-4 text-orange-600" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* KEW.PA Forms Tab */}
          <TabsContent value="kewpa-forms" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Borang KEW.PA</h2>
                <p className="text-gray-600">Sistem borang digital pengurusan aset kerajaan</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                <Plus className="w-4 h-4 mr-2" />
                Borang Baharu
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800">Template KEW.PA Tersedia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">{KEWPAFormTemplates.length}</div>
                  <p className="text-sm text-blue-700">Template borang rasmi</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                <CardHeader>
                  <CardTitle className="text-orange-800">Borang Aktif</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">{kewpaForms.filter(f => f.status !== 'completed').length}</div>
                  <p className="text-sm text-orange-700">Sedang diproses</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Borang Selesai</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{kewpaForms.filter(f => f.status === 'completed').length}</div>
                  <p className="text-sm text-green-700">Bulan ini</p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="templates" className="space-y-4">
              <TabsList>
                <TabsTrigger value="templates">Template Borang</TabsTrigger>
                <TabsTrigger value="active">Borang Aktif</TabsTrigger>
                <TabsTrigger value="completed">Borang Selesai</TabsTrigger>
              </TabsList>

              <TabsContent value="templates" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {KEWPAFormTemplates.map((template, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer border-blue-200">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-sm font-medium text-blue-800">{template.code}</CardTitle>
                            <p className="text-xs text-gray-600">{template.title}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-xs text-gray-500 mb-3">{template.description}</p>
                        <Button size="sm" variant="outline" className="w-full">
                          Guna Template
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="active" className="space-y-4">
                <div className="space-y-4">
                  {kewpaForms.filter(form => form.status !== 'completed').map((form) => (
                    <Card key={form.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{form.formCode}</h3>
                              <Badge className={getStatusColor(form.status)}>
                                {form.status.toUpperCase()}
                              </Badge>
                              {form.approvalRequired && (
                                <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                                  Perlu Kelulusan
                                </Badge>
                              )}
                            </div>
                            <h4 className="font-medium text-gray-800 mb-1">{form.formTitleMalay}</h4>
                            <p className="text-sm text-gray-600 mb-3">{form.description}</p>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-gray-500">Dicipta oleh:</span>
                                <p className="font-medium">{form.createdBy}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Tarikh:</span>
                                <p className="font-medium">{new Date(form.createdDate).toLocaleDateString('ms-MY')}</p>
                              </div>
                            </div>
                            <div className="mt-2">
                              <span className="text-gray-500 text-sm">Peringkat: </span>
                              <Badge variant="outline" className="text-xs">{form.workflowStage}</Badge>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="outline" size="sm">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="completed" className="space-y-4">
                <div className="space-y-4">
                  {kewpaForms.filter(form => form.status === 'completed').map((form) => (
                    <Card key={form.id} className="bg-green-50 border-green-200">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg text-green-800">{form.formCode}</h3>
                              <Badge className="bg-green-100 text-green-800 border-green-200">
                                SELESAI
                              </Badge>
                            </div>
                            <h4 className="font-medium text-green-700 mb-1">{form.formTitleMalay}</h4>
                            <p className="text-sm text-green-600 mb-3">{form.description}</p>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-green-600">Dicipta oleh:</span>
                                <p className="font-medium text-green-700">{form.createdBy}</p>
                              </div>
                              <div>
                                <span className="text-green-600">Tarikh:</span>
                                <p className="font-medium text-green-700">{new Date(form.createdDate).toLocaleDateString('ms-MY')}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-100">
                              <Eye className="w-4 h-4 text-green-600" />
                            </Button>
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-100">
                              <Download className="w-4 h-4 text-green-600" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* KEW.PS Forms Tab */}
          <TabsContent value="kewps-forms" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Borang KEW.PS</h2>
                <p className="text-gray-600">Sistem borang digital pengurusan stor kerajaan</p>
              </div>
              <Button className="bg-gradient-to-r from-green-600 to-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Borang Stor Baharu
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-800">Template KEW.PS Tersedia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{KEWPSFormTemplates.length}</div>
                  <p className="text-sm text-green-700">Template borang stor</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                <CardHeader>
                  <CardTitle className="text-orange-800">Borang Aktif</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">{kewpsForms.filter(f => f.status !== 'completed').length}</div>
                  <p className="text-sm text-orange-700">Sedang diproses</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800">Transaksi Stor</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">{kewpsForms.filter(f => f.status === 'completed').length}</div>
                  <p className="text-sm text-blue-700">Bulan ini</p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="templates" className="space-y-4">
              <TabsList>
                <TabsTrigger value="templates">Template Borang</TabsTrigger>
                <TabsTrigger value="active">Borang Aktif</TabsTrigger>
                <TabsTrigger value="transactions">Transaksi</TabsTrigger>
              </TabsList>

              <TabsContent value="templates" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {KEWPSFormTemplates.map((template, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer border-green-200">
                      <CardHeader className="pb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <Clipboard className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-sm font-medium text-green-800">{template.code}</CardTitle>
                            <p className="text-xs text-gray-600">{template.title}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-xs text-gray-500 mb-3">{template.description}</p>
                        <Button size="sm" variant="outline" className="w-full border-green-300 text-green-700 hover:bg-green-50">
                          Guna Template
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="active" className="space-y-4">
                <div className="space-y-4">
                  {kewpsForms.filter(form => form.status !== 'completed').map((form) => (
                    <Card key={form.id} className="hover:shadow-lg transition-shadow border-green-200">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg text-green-800">{form.formCode}</h3>
                              <Badge className={getStatusColor(form.status)}>
                                {form.status.toUpperCase()}
                              </Badge>
                              {form.approvalRequired && (
                                <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                                  Perlu Kelulusan
                                </Badge>
                              )}
                            </div>
                            <h4 className="font-medium text-green-700 mb-1">{form.formTitleMalay}</h4>
                            <p className="text-sm text-green-600 mb-3">{form.description}</p>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-green-600">Dicipta oleh:</span>
                                <p className="font-medium text-green-700">{form.createdBy}</p>
                              </div>
                              <div>
                                <span className="text-green-600">Tarikh:</span>
                                <p className="font-medium text-green-700">{new Date(form.createdDate).toLocaleDateString('ms-MY')}</p>
                              </div>
                            </div>
                            <div className="mt-2">
                              <span className="text-green-600 text-sm">Peringkat: </span>
                              <Badge variant="outline" className="text-xs border-green-300 text-green-700">{form.workflowStage}</Badge>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-50">
                              <Eye className="w-4 h-4 text-green-600" />
                            </Button>
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-50">
                              <Edit className="w-4 h-4 text-green-600" />
                            </Button>
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-50">
                              <Download className="w-4 h-4 text-green-600" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="transactions" className="space-y-4">
                <div className="space-y-4">
                  {kewpsForms.filter(form => form.status === 'completed').map((form) => (
                    <Card key={form.id} className="bg-green-50 border-green-200">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                              <h3 className="font-semibold text-lg text-green-800">{form.formCode}</h3>
                              <Badge className="bg-green-100 text-green-800 border-green-200">
                                SELESAI
                              </Badge>
                            </div>
                            <h4 className="font-medium text-green-700 mb-1">{form.formTitleMalay}</h4>
                            <p className="text-sm text-green-600 mb-3">{form.description}</p>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <span className="text-green-600">Diproses oleh:</span>
                                <p className="font-medium text-green-700">{form.createdBy}</p>
                              </div>
                              <div>
                                <span className="text-green-600">Tarikh Selesai:</span>
                                <p className="font-medium text-green-700">{new Date(form.createdDate).toLocaleDateString('ms-MY')}</p>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-100">
                              <Eye className="w-4 h-4 text-green-600" />
                            </Button>
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-100">
                              <Printer className="w-4 h-4 text-green-600" />
                            </Button>
                            <Button variant="outline" size="sm" className="border-green-300 hover:bg-green-100">
                              <Download className="w-4 h-4 text-green-600" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card className="bg-gradient-to-br from-indigo-50 to-purple-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-indigo-700">
                  <FileText className="w-5 h-5" />
                  Jana Laporan Rasmi
                </CardTitle>
                <CardDescription>Laporan pematuhan kerajaan mengikut standard KEW.PA dan KEW.PS</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 border border-blue-200 rounded-lg hover:shadow-md transition-shadow bg-blue-50">
                    <h3 className="font-semibold mb-2 text-blue-800">Laporan Daftar Aset</h3>
                    <p className="text-sm text-blue-700 mb-4">Senarai lengkap aset dengan penilaian</p>
                    <Button variant="outline" className="w-full border-blue-300 text-blue-700 hover:bg-blue-100">
                      <Download className="w-4 h-4 mr-2" />
                      Jana PDF
                    </Button>
                  </div>
                  
                  <div className="p-4 border border-green-200 rounded-lg hover:shadow-md transition-shadow bg-green-50">
                    <h3 className="font-semibold mb-2 text-green-800">Laporan Inventori Stor</h3>
                    <p className="text-sm text-green-700 mb-4">Paras stok semasa dan penilaian</p>
                    <Button variant="outline" className="w-full border-green-300 text-green-700 hover:bg-green-100">
                      <Download className="w-4 h-4 mr-2" />
                      Jana Excel
                    </Button>
                  </div>

                  <div className="p-4 border border-purple-200 rounded-lg hover:shadow-md transition-shadow bg-purple-50">
                    <h3 className="font-semibold mb-2 text-purple-800">Sijil Pemeriksaan</h3>
                    <p className="text-sm text-purple-700 mb-4">Sijil tahunan siap pemeriksaan</p>
                    <Button variant="outline" className="w-full border-purple-300 text-purple-700 hover:bg-purple-100">
                      <Download className="w-4 h-4 mr-2" />
                      Jana Sijil
                    </Button>
                  </div>

                  <div className="p-4 border border-orange-200 rounded-lg hover:shadow-md transition-shadow bg-orange-50">
                    <h3 className="font-semibold mb-2 text-orange-800">Laporan Pergerakan</h3>
                    <p className="text-sm text-orange-700 mb-4">Rekod pergerakan dan pemindahan aset</p>
                    <Button variant="outline" className="w-full border-orange-300 text-orange-700 hover:bg-orange-100">
                      <Download className="w-4 h-4 mr-2" />
                      Jana Laporan
                    </Button>
                  </div>

                  <div className="p-4 border border-teal-200 rounded-lg hover:shadow-md transition-shadow bg-teal-50">
                    <h3 className="font-semibold mb-2 text-teal-800">Laporan Penyelenggaraan</h3>
                    <p className="text-sm text-teal-700 mb-4">Rekod penyelenggaraan dan pembaikan</p>
                    <Button variant="outline" className="w-full border-teal-300 text-teal-700 hover:bg-teal-100">
                      <Download className="w-4 h-4 mr-2" />
                      Jana Laporan
                    </Button>
                  </div>

                  <div className="p-4 border border-red-200 rounded-lg hover:shadow-md transition-shadow bg-red-50">
                    <h3 className="font-semibold mb-2 text-red-800">Laporan Susut Nilai</h3>
                    <p className="text-sm text-red-700 mb-4">Pengiraan susut nilai dan nilai buku</p>
                    <Button variant="outline" className="w-full border-red-300 text-red-700 hover:bg-red-100">
                      <Download className="w-4 h-4 mr-2" />
                      Jana Laporan
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Tab */}
          <TabsContent value="integration" className="space-y-6">
            <Card className="bg-gradient-to-br from-indigo-50 to-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-indigo-700">
                  <Globe className="w-5 h-5" />
                  Status Integrasi Sistem
                </CardTitle>
                <CardDescription>Sambungan dengan sistem kerajaan dan platform luaran</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-green-900">Integrasi Info-T Aset</h3>
                          <p className="text-sm text-green-700">Sistem Maklumat Aset Kerajaan</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">Status Sambungan</span>
                          <Badge className="bg-green-100 text-green-800 border-green-200">Tersambung</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">Sync Terakhir</span>
                          <span className="text-sm text-green-600">5 minit lalu</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">Rekod Tersync</span>
                          <span className="text-sm text-green-600">1,247</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-green-700">Integriti Data</span>
                          <span className="text-sm text-green-600">100%</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-blue-900">Integrasi iStor</h3>
                          <p className="text-sm text-blue-700">Sistem Pengurusan Stor Kerajaan</p>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-blue-700">Status Sambungan</span>
                          <Badge className="bg-blue-100 text-blue-800 border-blue-200">Aktif</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-blue-700">Sync Terakhir</span>
                          <span className="text-sm text-blue-600">2 minit lalu</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-blue-700">Item Stor</span>
                          <span className="text-sm text-blue-600">856</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-blue-700">Transaksi Hari</span>
                          <span className="text-sm text-blue-600">23</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                      <div className="text-center">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                          <FileText className="w-5 h-5 text-purple-600" />
                        </div>
                        <h4 className="font-medium text-purple-800">Digital Forms</h4>
                        <p className="text-sm text-purple-600 mt-1">KEW.PA & KEW.PS</p>
                        <Badge className="mt-2 bg-purple-100 text-purple-800 border-purple-200">Beroperasi</Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="text-center">
                        <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                          <QrCode className="w-5 h-5 text-yellow-600" />
                        </div>
                        <h4 className="font-medium text-yellow-800">QR Generator</h4>
                        <p className="text-sm text-yellow-600 mt-1">Asset Tagging</p>
                        <Badge className="mt-2 bg-yellow-100 text-yellow-800 border-yellow-200">Siap</Badge>
                      </div>
                    </div>

                    <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                      <div className="text-center">
                        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                          <Shield className="w-5 h-5 text-teal-600" />
                        </div>
                        <h4 className="font-medium text-teal-800">Security Layer</h4>
                        <p className="text-sm text-teal-600 mt-1">Data Protection</p>
                        <Badge className="mt-2 bg-teal-100 text-teal-800 border-teal-200">Aktif</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Force Sync Semua
                    </Button>
                    <Button variant="outline">
                      <Settings className="w-4 h-4 mr-2" />
                      Konfigurasi
                    </Button>
                    <Button variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Lihat Log
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Integration Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-gray-800">Statistik Integrasi Harian</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">247</div>
                    <p className="text-sm text-green-700">Rekod Tersync</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">23</div>
                    <p className="text-sm text-blue-700">Transaksi Stor</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">12</div>
                    <p className="text-sm text-purple-700">Borang Selesai</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">0</div>
                    <p className="text-sm text-orange-700">Ralat Sistem</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Asset Form Dialog */}
      {showAssetForm && (
        <Dialog open={showAssetForm} onOpenChange={setShowAssetForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-600" />
                Tambah Aset Baharu (KEW.PA)
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Kod Aset</Label>
                  <Input placeholder="PA-XXX-2024" />
                </div>
                <div>
                  <Label>Kod Nasional</Label>
                  <Input placeholder="5610170300000000" />
                </div>
              </div>
              <div>
                <Label>Penerangan Aset</Label>
                <Input placeholder="Komputer Desktop Dell OptiPlex..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Kategori</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="capital">Harta Modal (≥RM2,000)</SelectItem>
                      <SelectItem value="low-value">Bernilai Rendah (&lt;RM2,000)</SelectItem>
                      <SelectItem value="consumable">Habis Pakai</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Harga Asal (RM)</Label>
                  <Input type="number" placeholder="0.00" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Lokasi</Label>
                  <Input placeholder="Bilik IT, Aras 2" />
                </div>
                <div>
                  <Label>Penjaga</Label>
                  <Input placeholder="Nama pegawai" />
                </div>
              </div>
              <div>
                <Label>Spesifikasi</Label>
                <Textarea placeholder="Intel i7, 16GB RAM, 512GB SSD..." />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowAssetForm(false)}>
                  Batal
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Aset
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Inventory Form Dialog */}
      {showInventoryForm && (
        <Dialog open={showInventoryForm} onOpenChange={setShowInventoryForm}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-green-600" />
                Tambah Item Stor Baharu (KEW.PS)
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Kod Stok</Label>
                  <Input placeholder="ST-XXX-001" />
                </div>
                <div>
                  <Label>Kategori</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="office">Alat Tulis Pejabat</SelectItem>
                      <SelectItem value="it">Bekalan IT</SelectItem>
                      <SelectItem value="cleaning">Bekalan Pembersihan</SelectItem>
                      <SelectItem value="medical">Bekalan Perubatan</SelectItem>
                      <SelectItem value="maintenance">Bekalan Penyelenggaraan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label>Penerangan Item</Label>
                <Input placeholder="Kertas A4 80gsm White..." />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Unit Ukuran</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Unit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="piece">Keping</SelectItem>
                      <SelectItem value="box">Kotak</SelectItem>
                      <SelectItem value="ream">Rim</SelectItem>
                      <SelectItem value="bottle">Botol</SelectItem>
                      <SelectItem value="pack">Pek</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Kuantiti Diterima</Label>
                  <Input type="number" placeholder="0" />
                </div>
                <div>
                  <Label>Harga Unit (RM)</Label>
                  <Input type="number" step="0.01" placeholder="0.00" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Stok Minimum</Label>
                  <Input type="number" placeholder="10" />
                </div>
                <div>
                  <Label>Stok Maksimum</Label>
                  <Input type="number" placeholder="100" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Lokasi Stor</Label>
                  <Input placeholder="Stor Utama A" />
                </div>
                <div>
                  <Label>Nombor Batch</Label>
                  <Input placeholder="BT240701" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowInventoryForm(false)}>
                  Batal
                </Button>
                <Button className="bg-gradient-to-r from-green-600 to-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Item
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
