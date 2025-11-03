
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
  RefreshCw
} from 'lucide-react';

interface Asset {
  id: string;
  assetCode: string;
  nationalCode: string;
  description: string;
  category: 'capital' | 'low-value';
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
  status: 'active' | 'maintenance' | 'disposed' | 'missing';
}

interface StoreItem {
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
}

interface FormWorkflow {
  id: string;
  formType: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  assignedTo: string;
  dueDate: string;
  progress: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export default function ComprehensiveAssetManagement() {
  const [activeTab, setActiveTab] = useState('overview');
  const [assets, setAssets] = useState<Asset[]>([]);
  const [storeItems, setStoreItems] = useState<StoreItem[]>([]);
  const [workflows, setWorkflows] = useState<FormWorkflow[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Initialize with comprehensive sample data
  useEffect(() => {
    // Sample Assets Data
    const sampleAssets: Asset[] = [
      {
        id: '1',
        assetCode: 'PA-001-2024',
        nationalCode: '5610170300000000',
        description: 'Meja Tulis Kayu 2 Warna',
        category: 'capital',
        originalPrice: 1500.00,
        currentValue: 1200.00,
        acquisitionDate: '2024-01-15',
        condition: 'good',
        location: 'Bilik 201, Aras 2',
        custodian: 'Ahmad bin Hassan',
        department: 'Perbendaharaan Malaysia',
        supplier: 'Syarikat Daya Maju S/B',
        warrantyExpiry: '2027-01-15',
        lastInspection: '2024-06-15',
        maintenanceSchedule: '2024-12-15',
        qrCode: 'QR-PA001-2024',
        status: 'active'
      },
      {
        id: '2',
        assetCode: 'PA-002-2024',
        nationalCode: '5620170300000000',
        description: 'Komputer Desktop HP EliteDesk',
        category: 'capital',
        originalPrice: 2800.00,
        currentValue: 2100.00,
        acquisitionDate: '2024-02-20',
        condition: 'excellent',
        location: 'IT Department',
        custodian: 'Siti Nurhaliza',
        department: 'Teknologi Maklumat',
        supplier: 'Tech Solutions Sdn Bhd',
        warrantyExpiry: '2027-02-20',
        lastInspection: '2024-07-01',
        qrCode: 'QR-PA002-2024',
        status: 'active'
      },
      {
        id: '3',
        assetCode: 'PA-003-2024',
        nationalCode: '5630170300000000',
        description: 'Kerusi Pejabat Ergonomik',
        category: 'low-value',
        originalPrice: 450.00,
        currentValue: 300.00,
        acquisitionDate: '2024-03-10',
        condition: 'fair',
        location: 'Open Office Area',
        custodian: 'Muhammad Farid',
        department: 'Pentadbiran',
        supplier: 'Office Furniture Mall',
        lastInspection: '2024-06-30',
        qrCode: 'QR-PA003-2024',
        status: 'maintenance'
      }
    ];

    // Sample Store Items Data
    const sampleStoreItems: StoreItem[] = [
      {
        id: '1',
        stockCode: 'ST-001',
        description: 'Kertas A4 80gsm',
        category: 'Office Supplies',
        unitOfMeasure: 'Ream',
        currentStock: 150,
        minimumStock: 50,
        maximumStock: 300,
        unitPrice: 12.50,
        totalValue: 1875.00,
        location: 'Store Room A',
        lastReceived: '2024-06-15',
        lastIssued: '2024-07-01',
        status: 'available'
      },
      {
        id: '2',
        stockCode: 'ST-002',
        description: 'Toner Cartridge HP CF244A',
        category: 'IT Supplies',
        unitOfMeasure: 'Unit',
        currentStock: 5,
        minimumStock: 10,
        maximumStock: 50,
        unitPrice: 385.00,
        totalValue: 1925.00,
        location: 'IT Store',
        expiryDate: '2026-12-31',
        lastReceived: '2024-05-20',
        status: 'low-stock'
      },
      {
        id: '3',
        stockCode: 'ST-003',
        description: 'Pembersih Permukaan',
        category: 'Cleaning Supplies',
        unitOfMeasure: 'Bottle',
        currentStock: 0,
        minimumStock: 20,
        maximumStock: 100,
        unitPrice: 8.90,
        totalValue: 0.00,
        location: 'Cleaning Store',
        expiryDate: '2025-03-15',
        lastReceived: '2024-01-10',
        status: 'out-of-stock'
      }
    ];

    // Sample Workflows
    const sampleWorkflows: FormWorkflow[] = [
      {
        id: '1',
        formType: 'KEW.PA-1',
        title: 'Asset Reception - Office Equipment',
        status: 'in-progress',
        assignedTo: 'Roslan b. Aziz',
        dueDate: '2024-07-15',
        progress: 65,
        priority: 'high'
      },
      {
        id: '2',
        formType: 'KEW.PS-1',
        title: 'Store Receipt - IT Supplies',
        status: 'pending',
        assignedTo: 'Ahmad Zakaria',
        dueDate: '2024-07-12',
        progress: 25,
        priority: 'medium'
      },
      {
        id: '3',
        formType: 'KEW.PA-12',
        title: 'Annual Asset Inspection',
        status: 'completed',
        assignedTo: 'Fatimah Hassan',
        dueDate: '2024-07-01',
        progress: 100,
        priority: 'high'
      }
    ];

    setAssets(sampleAssets);
    setStoreItems(sampleStoreItems);
    setWorkflows(sampleWorkflows);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'available':
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'maintenance':
      case 'in-progress':
      case 'low-stock':
        return 'bg-orange-100 text-orange-800';
      case 'pending':
        return 'bg-blue-100 text-blue-800';
      case 'disposed':
      case 'missing':
      case 'out-of-stock':
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'expired':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-blue-100 text-blue-800';
      case 'low':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalAssetValue = assets.reduce((sum, asset) => sum + asset.currentValue, 0);
  const totalStoreValue = storeItems.reduce((sum, item) => sum + item.totalValue, 0);
  const pendingWorkflows = workflows.filter(w => w.status === 'pending').length;
  const completedWorkflows = workflows.filter(w => w.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-900">Asset Inventory Management</h1>
                <p className="text-gray-600 text-lg">KEW.PA & KEW.PS Integrated System</p>
                <div className="flex items-center gap-4 mt-2">
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Info-T Compliant
                  </Badge>
                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                    <Shield className="w-3 h-3 mr-1" />
                    Government Standard
                  </Badge>
                  <Badge variant="outline" className="text-purple-600 border-purple-600">
                    <Zap className="w-3 h-3 mr-1" />
                    Digital Forms
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600">
                <Plus className="w-4 h-4 mr-2" />
                Quick Add
              </Button>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Asset Value</p>
                    <p className="text-2xl font-bold text-green-600">
                      RM{totalAssetValue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <DollarSign className="w-8 h-8 text-green-500" />
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {assets.length} active assets
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Store Inventory</p>
                    <p className="text-2xl font-bold text-blue-600">
                      RM{totalStoreValue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <Database className="w-8 h-8 text-blue-500" />
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {storeItems.length} store items
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending Workflows</p>
                    <p className="text-2xl font-bold text-orange-600">{pendingWorkflows}</p>
                  </div>
                  <Clock className="w-8 h-8 text-orange-500" />
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  Requires attention
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Completed Tasks</p>
                    <p className="text-2xl font-bold text-purple-600">{completedWorkflows}</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-purple-500" />
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  This month
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="assets">Assets (KEW.PA)</TabsTrigger>
            <TabsTrigger value="inventory">Inventory (KEW.PS)</TabsTrigger>
            <TabsTrigger value="workflows">Workflows</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Asset inspection completed</p>
                        <p className="text-xs text-gray-500">KEW.PA-12 - Annual inspection for IT equipment</p>
                      </div>
                      <span className="text-xs text-gray-500">2h ago</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <Package className="w-5 h-5 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">New asset registered</p>
                        <p className="text-xs text-gray-500">KEW.PA-1 - Office furniture received</p>
                      </div>
                      <span className="text-xs text-gray-500">5h ago</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                      <AlertTriangle className="w-5 h-5 text-orange-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">Low stock alert</p>
                        <p className="text-xs text-gray-500">Toner cartridges below minimum level</p>
                      </div>
                      <span className="text-xs text-gray-500">1d ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    System Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Info-T Asset Connection</span>
                      <Badge className="bg-green-100 text-green-800">Connected</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">iStor Integration</span>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Digital Forms</span>
                      <Badge className="bg-green-100 text-green-800">Online</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">QR Code Generator</span>
                      <Badge className="bg-green-100 text-green-800">Operational</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Last Backup</span>
                      <span className="text-sm text-gray-600">2 hours ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Package className="w-6 h-6" />
                    <span className="text-sm">Register Asset</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Database className="w-6 h-6" />
                    <span className="text-sm">Store Receipt</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Eye className="w-6 h-6" />
                    <span className="text-sm">Asset Inspection</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <FileText className="w-6 h-6" />
                    <span className="text-sm">Generate Report</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Assets Tab */}
          <TabsContent value="assets" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Asset Management (KEW.PA)</h2>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input 
                    placeholder="Search assets..." 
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
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="capital">Capital Assets</SelectItem>
                    <SelectItem value="low-value">Low Value Assets</SelectItem>
                  </SelectContent>
                </Select>
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Asset
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {assets.map((asset) => (
                <Card key={asset.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg">{asset.assetCode}</h3>
                          <Badge className={getStatusColor(asset.status)}>
                            {asset.status.toUpperCase()}
                          </Badge>
                          <Badge variant="outline">
                            {asset.category === 'capital' ? 'Capital Asset' : 'Low Value'}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Description:</span>
                            <p className="font-medium">{asset.description}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Current Value:</span>
                            <p className="font-medium text-green-600">
                              RM{asset.currentValue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Location:</span>
                            <p className="font-medium">{asset.location}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Custodian:</span>
                            <p className="font-medium">{asset.custodian}</p>
                          </div>
                        </div>

                        {asset.lastInspection && (
                          <div className="text-xs text-gray-500">
                            Last Inspection: {new Date(asset.lastInspection).toLocaleDateString('en-MY')}
                            {asset.maintenanceSchedule && (
                              <span> | Next Maintenance: {new Date(asset.maintenanceSchedule).toLocaleDateString('en-MY')}</span>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <QrCode className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Store Inventory (KEW.PS)</h2>
              <Button className="bg-gradient-to-r from-green-600 to-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Store Item
              </Button>
            </div>

            <div className="grid gap-4">
              {storeItems.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg">{item.stockCode}</h3>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge variant="outline">{item.category}</Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Description:</span>
                            <p className="font-medium">{item.description}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Current Stock:</span>
                            <p className="font-medium">
                              {item.currentStock} {item.unitOfMeasure}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Unit Price:</span>
                            <p className="font-medium">
                              RM{item.unitPrice.toFixed(2)}
                            </p>
                          </div>
                          <div>
                            <span className="text-gray-500">Total Value:</span>
                            <p className="font-medium text-green-600">
                              RM{item.totalValue.toFixed(2)}
                            </p>
                          </div>
                        </div>

                        {/* Stock Level Indicator */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span>Stock Level</span>
                            <span>{item.currentStock} / {item.maximumStock}</span>
                          </div>
                          <Progress 
                            value={(item.currentStock / item.maximumStock) * 100} 
                            className="h-2"
                          />
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Workflows Tab */}
          <TabsContent value="workflows" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Active Workflows</h2>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                New Workflow
              </Button>
            </div>

            <div className="grid gap-4">
              {workflows.map((workflow) => (
                <Card key={workflow.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg">{workflow.title}</h3>
                          <Badge className={getStatusColor(workflow.status)}>
                            {workflow.status.replace('-', ' ').toUpperCase()}
                          </Badge>
                          <Badge className={getPriorityColor(workflow.priority)} variant="outline">
                            {workflow.priority.toUpperCase()}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Form Type:</span>
                            <p className="font-medium">{workflow.formType}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Assigned To:</span>
                            <p className="font-medium">{workflow.assignedTo}</p>
                          </div>
                          <div>
                            <span className="text-gray-500">Due Date:</span>
                            <p className="font-medium">{new Date(workflow.dueDate).toLocaleDateString('en-MY')}</p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span>Progress</span>
                            <span>{workflow.progress}%</span>
                          </div>
                          <Progress value={workflow.progress} className="h-2" />
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Generate Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-semibold mb-2">Asset Register Report</h3>
                    <p className="text-sm text-gray-600 mb-4">Complete asset listing with valuations</p>
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Generate PDF
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-semibold mb-2">Store Inventory Report</h3>
                    <p className="text-sm text-gray-600 mb-4">Current stock levels and valuations</p>
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Generate Excel
                    </Button>
                  </div>
                  <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <h3 className="font-semibold mb-2">Inspection Certificate</h3>
                    <p className="text-sm text-gray-600 mb-4">Annual inspection completion certificate</p>
                    <Button variant="outline" className="w-full">
                      <Download className="w-4 h-4 mr-2" />
                      Generate Certificate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Tab */}
          <TabsContent value="integration" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  System Integration Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <h3 className="font-semibold text-green-900 mb-2">Info-T Asset Integration</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Connection Status</span>
                          <Badge className="bg-green-100 text-green-800">Connected</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Last Sync</span>
                          <span className="text-sm text-gray-600">5 minutes ago</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Records Synced</span>
                          <span className="text-sm text-gray-600">1,247</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <h3 className="font-semibold text-blue-900 mb-2">iStor Integration</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Connection Status</span>
                          <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Last Sync</span>
                          <span className="text-sm text-gray-600">2 minutes ago</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">Store Items</span>
                          <span className="text-sm text-gray-600">856</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Force Sync
                    </Button>
                    <Button variant="outline">
                      <Settings className="w-4 h-4 mr-2" />
                      Configure
                    </Button>
                    <Button variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      View Logs
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
