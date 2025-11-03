import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernHeader } from "@/components/shared/ModernHeader";
import {
  Building2,
  Package,
  TrendingUp,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Shield,
  Star,
  Zap,
  Activity,
  Target,
  Award,
  Calendar,
  MapPin,
  ClipboardList,
  PackageOpen,
  Settings,
  Search,
  ArrowRightLeft,
  ClipboardCheck,
  Truck, // Import Truck icon
  Download // Import Download icon
} from "lucide-react";

export default function UnifiedDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // Fetch all data
  const { data: assets, isLoading: loadingAssets } = useQuery({
    queryKey: ['/api/assets'],
    queryFn: async () => {
      const response = await fetch('/api/assets');
      if (!response.ok) throw new Error('Failed to fetch assets');
      return response.json();
    }
  });

  const { data: inventory, isLoading: loadingInventory } = useQuery({
    queryKey: ['/api/inventory'],
    queryFn: async () => {
      const response = await fetch('/api/inventory');
      if (!response.ok) throw new Error('Failed to fetch inventory');
      return response.json();
    }
  });

  const { data: inspections } = useQuery({
    queryKey: ['/api/inspections'],
    queryFn: async () => {
      const response = await fetch('/api/inspections');
      if (!response.ok) throw new Error('Failed to fetch inspections');
      return response.json();
    }
  });

  const { data: maintenance } = useQuery({
    queryKey: ['/api/maintenance'],
    queryFn: async () => {
      const response = await fetch('/api/maintenance');
      if (!response.ok) throw new Error('Failed to fetch maintenance');
      return response.json();
    }
  });

  // Calculate statistics
  const dashboardStats = {
    assets: {
      total: assets?.length || 0,
      capital: assets?.filter((a: any) => parseFloat(a.cost || 0) >= 2000).length || 0,
      lowValue: assets?.filter((a: any) => parseFloat(a.cost || 0) < 2000).length || 0,
      pendingInspection: assets?.filter((a: any) => a.status === 'pending_inspection').length || 0,
      maintenance: assets?.filter((a: any) => a.condition === 'poor').length || 0,
      active: assets?.filter((a: any) => a.status === 'active').length || 0,
      totalValue: assets?.reduce((sum: number, asset: any) => sum + parseFloat(asset.cost || 0), 0) || 0
    },
    inventory: {
      totalItems: inventory?.length || 0,
      lowStock: inventory?.filter((i: any) => i.quantity <= i.reorderLevel && i.quantity > 0).length || 0,
      outOfStock: inventory?.filter((i: any) => i.quantity === 0).length || 0,
      expired: inventory?.filter((i: any) => i.expiryDate && new Date(i.expiryDate) < new Date()).length || 0,
      pendingReceipt: inventory?.filter((i: any) => i.status === 'pending').length || 0
    },
    compliance: {
      kewPaCompliance: 94,
      kewPsCompliance: 98,
      pendingForms: 6,
      overdueActions: 2
    }
  };

  // Quick actions based on user role
  const getQuickActions = () => {
    const actions = [];

    if (user?.role !== 'visitor') {
      actions.push(
        {
          title: "Register Asset",
          description: "Add new fixed asset",
          icon: <ClipboardCheck className="h-5 w-5" />,
          path: "/asset-registration",
          framework: "kewpa" as const
        },
        {
          title: "Add Inventory",
          description: "Register store item",
          icon: <Package className="h-5 w-5" />,
          path: "/inventory",
          framework: "kewps" as const
        },
        {
          title: "KEW Forms",
          description: "Generate official forms",
          icon: <FileText className="h-5 w-5" />,
          path: "/kew-forms",
          framework: "general" as const
        },
        {
          title: "Offline Sync",
          description: "Manage offline data",
          icon: <Download className="h-5 w-5" />,
          path: "/offline-sync",
          framework: "general" as const
        }
      );
    }

    if (['admin', 'manager'].includes(user?.role || '')) {
      actions.push(
        {
          title: "Asset Inspection",
          description: "Schedule inspection",
          icon: <Search className="h-5 w-5" />,
          path: "/asset-inspection",
          framework: "kewpa" as const
        },
        {
          title: "System Reports",
          description: "Generate compliance reports",
          icon: <BarChart3 className="h-5 w-5" />,
          path: "/roadmap-analysis",
          framework: "general" as const
        }
      );
    }

    return actions;
  };

  if (user?.role === 'visitor') {
    return (
      <div className="space-y-6">
        <ModernHeader
          title="Visitor Dashboard"
          subtitle="Limited access view of system overview"
          badges={[
            { text: "Visitor Access", variant: "warning" }
          ]}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <ModernCard variant="kewpa">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
              <ClipboardList className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{dashboardStats.assets.total}</div>
              <p className="text-xs text-gray-600">Fixed assets registered</p>
            </CardContent>
          </ModernCard>

          <ModernCard variant="kewps">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Inventory Items</CardTitle>
              <Package className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{dashboardStats.inventory.totalItems}</div>
              <p className="text-xs text-gray-600">Store items managed</p>
            </CardContent>
          </ModernCard>

          <ModernCard variant="infot">
            <CardHeader>
              <CardTitle className="text-sm font-medium">System Health</CardTitle>
              <Activity className="h-4 w-4 text-amber-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-600">98%</div>
              <p className="text-xs text-gray-600">Overall compliance</p>
            </CardContent>
          </ModernCard>

          <ModernCard variant="metric">
            <CardHeader>
              <CardTitle className="text-sm font-medium">Data Quality</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">96%</div>
              <p className="text-xs text-gray-600">Records accuracy</p>
            </CardContent>
          </ModernCard>
        </div>

        <ModernCard>
          <CardHeader>
            <CardTitle>Access Information</CardTitle>
            <CardDescription>Your current access level and available features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <ModernBadge variant="warning">Read-Only Access</ModernBadge>
              <span className="text-sm text-gray-600">View system data without modification rights</span>
            </div>
            <p className="text-sm text-gray-600">
              You can view asset and inventory information, but cannot create, edit, or delete records.
              Contact your administrator for additional access if needed.
            </p>
          </CardContent>
        </ModernCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-green-800 text-white p-6 rounded-lg shadow-xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">🏛️ PAPAN PEMUKA RASMI</h1>
            <p className="text-blue-100 text-lg">Sistem Bersepadu Pengurusan Aset & Stor Kerajaan</p>
            <div className="flex items-center gap-4 mt-3">
              <span className="px-3 py-1 bg-blue-600/80 rounded-full text-sm font-medium">📋 KEW.PA Framework</span>
              <span className="px-3 py-1 bg-green-600/80 rounded-full text-sm font-medium">🏪 KEW.PS Framework</span>
              <span className="px-3 py-1 bg-amber-600/80 rounded-full text-sm font-medium">💼 Government Framework</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-200">Jabatan Perkhidmatan Veterinar</div>
            <div className="text-sm text-blue-200">Negeri Perak Darul Ridzuan</div>
            <div className="text-lg font-bold text-yellow-300 mt-1">G-VET Asset (KEW.PA) & iStor (KEW.PS)</div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">System Overview</TabsTrigger>
          <TabsTrigger value="kewpa">KEW.PA Assets</TabsTrigger>
          <TabsTrigger value="kewps">KEW.PS Store</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ModernCard variant="kewpa" className="dashboard-widget kewpa-widget">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
                <Building2 className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{dashboardStats.assets.total}</div>
                <p className="text-xs text-gray-600 mt-1">
                  Capital: {dashboardStats.assets.capital} | Low-Value: {dashboardStats.assets.lowValue}
                </p>
              </CardContent>
            </ModernCard>

            <ModernCard variant="kewps" className="dashboard-widget kewps-widget">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Store Inventory</CardTitle>
                <Package className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{dashboardStats.inventory.totalItems}</div>
                <p className="text-xs text-gray-600 mt-1">
                  Low Stock: {dashboardStats.inventory.lowStock} | Out: {dashboardStats.inventory.outOfStock}
                </p>
              </CardContent>
            </ModernCard>

            <ModernCard variant="infot" className="dashboard-widget infot-widget">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
                <Shield className="h-4 w-4 text-amber-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">{dashboardStats.compliance.kewPaCompliance}%</div>
                <Progress value={dashboardStats.compliance.kewPaCompliance} className="mt-2" />
              </CardContent>
            </ModernCard>

            <ModernCard variant="metric" className="dashboard-widget">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Asset Value</CardTitle>
                <TrendingUp className="h-4 w-4 text-gray-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">RM {dashboardStats.assets.totalValue.toLocaleString()}</div>
                <p className="text-xs text-gray-600 mt-1">Total portfolio value</p>
              </CardContent>
            </ModernCard>
          </div>

          {/* Quick Actions */}
          <ModernCard>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {getQuickActions().map((action, index) => (
                  <ModernButton
                    key={index}
                    variant={action.framework}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => setLocation(action.path)}
                  >
                    {action.icon}
                    <div className="text-center">
                      <div className="font-medium text-sm">{action.title}</div>
                      <div className="text-xs opacity-80">{action.description}</div>
                    </div>
                  </ModernButton>
                ))}
              </div>
            </CardContent>
          </ModernCard>

          {/* Recent Activities */}
          <div className="grid gap-6 md:grid-cols-2">
            <ModernCard variant="kewpa">
              <CardHeader>
                <CardTitle className="text-blue-700">Recent Asset Activities</CardTitle>
                <CardDescription>Latest KEW.PA framework operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <ClipboardCheck className="h-4 w-4 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Asset A001 registered</p>
                    <p className="text-xs text-gray-600">2 hours ago</p>
                  </div>
                  <ModernBadge variant="kewpa" size="sm">KEW.PA-1</ModernBadge>
                </div>
                <div className="flex items-center gap-3">
                  <Search className="h-4 w-4 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Inspection completed</p>
                    <p className="text-xs text-gray-600">1 day ago</p>
                  </div>
                  <ModernBadge variant="success" size="sm">Completed</ModernBadge>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard variant="kewps">
              <CardHeader>
                <CardTitle className="text-green-700">Recent Store Activities</CardTitle>
                <CardDescription>Latest KEW.PS framework operations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Package className="h-4 w-4 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Receipt processed</p>
                    <p className="text-xs text-gray-600">3 hours ago</p>
                  </div>
                  <ModernBadge variant="kewps" size="sm">KEW.PS-1</ModernBadge>
                </div>
                <div className="flex items-center gap-3">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Low stock alert</p>
                    <p className="text-xs text-gray-600">5 hours ago</p>
                  </div>
                  <ModernBadge variant="warning" size="sm">Alert</ModernBadge>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        <TabsContent value="kewpa" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ModernCard variant="kewpa">
              <CardHeader>
                <CardTitle className="text-blue-700">Asset Portfolio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm">Total Assets</span>
                  <span className="font-bold text-blue-600">{dashboardStats.assets.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Active</span>
                  <span className="font-bold text-green-600">{dashboardStats.assets.active}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Need Maintenance</span>
                  <span className="font-bold text-amber-600">{dashboardStats.assets.maintenance}</span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Total Value</span>
                    <span className="font-bold">RM {dashboardStats.assets.totalValue.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard variant="kewpa">
              <CardHeader>
                <CardTitle className="text-blue-700">KEW.PA Modules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <ModernButton variant="kewpa" size="sm" className="w-full justify-start" onClick={() => setLocation('/asset-registration')}>
                  <ClipboardCheck className="h-4 w-4 mr-2" />
                  Asset Registration
                </ModernButton>
                <ModernButton variant="kewpa" size="sm" className="w-full justify-start" onClick={() => setLocation('/asset-inspection')}>
                  <Search className="h-4 w-4 mr-2" />
                  Asset Inspection
                </ModernButton>
                <ModernButton variant="kewpa" size="sm" className="w-full justify-start" onClick={() => setLocation('/asset-maintenance')}>
                  <Settings className="h-4 w-4 mr-2" />
                  Asset Maintenance
                </ModernButton>
                <ModernButton variant="kewpa" size="sm" className="w-full justify-start" onClick={() => setLocation('/asset-movement')}>
                  <ArrowRightLeft className="h-4 w-4 mr-2" />
                  Asset Movement
                </ModernButton>
              </CardContent>
            </ModernCard>

            <ModernCard variant="kewpa">
              <CardHeader>
                <CardTitle className="text-blue-700">Compliance Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">KEW.PA Compliance</span>
                    <span className="text-sm font-bold">{dashboardStats.compliance.kewPaCompliance}%</span>
                  </div>
                  <Progress value={dashboardStats.compliance.kewPaCompliance} className="h-2" />
                </div>
                <div className="pt-2 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Pending Forms</span>
                    <ModernBadge variant="warning" size="sm">{dashboardStats.compliance.pendingForms}</ModernBadge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Overdue Actions</span>
                    <ModernBadge variant="error" size="sm">{dashboardStats.compliance.overdueActions}</ModernBadge>
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        <TabsContent value="kewps" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ModernCard variant="kewps">
              <CardHeader>
                <CardTitle className="text-green-700">Store Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm">Total Items</span>
                  <span className="font-bold text-green-600">{dashboardStats.inventory.totalItems}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Low Stock</span>
                  <span className="font-bold text-amber-600">{dashboardStats.inventory.lowStock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Out of Stock</span>
                  <span className="font-bold text-red-600">{dashboardStats.inventory.outOfStock}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Expired Items</span>
                  <span className="font-bold text-red-600">{dashboardStats.inventory.expired}</span>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard variant="kewps">
              <CardHeader>
                <CardTitle className="text-green-700">KEW.PS Operations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <ModernButton variant="kewps" size="sm" className="w-full justify-start" onClick={() => setLocation('/store-receipts')}>
                  <Truck className="h-4 w-4 mr-2" />
                  Store Receipts
                </ModernButton>
                <ModernButton variant="kewps" size="sm" className="w-full justify-start" onClick={() => setLocation('/inventory-management')}>
                  <Package className="h-4 w-4 mr-2" />
                  Inventory Management
                </ModernButton>
                <ModernButton variant="kewps" size="sm" className="w-full justify-start" onClick={() => setLocation('/store-verification')}>
                  <ClipboardCheck className="h-4 w-4 mr-2" />
                  Store Verification
                </ModernButton>
                <ModernButton variant="kewps" size="sm" className="w-full justify-start" onClick={() => setLocation('/stock-movement')}>
                  <ArrowRightLeft className="h-4 w-4 mr-2" />
                  Stock Movement
                </ModernButton>
              </CardContent>
            </ModernCard>

            <ModernCard className="border-purple-200 bg-gradient-to-br from-purple-50 to-indigo-50">
              <CardHeader>
                <CardTitle className="text-purple-700">KEW.AH Modules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <ModernButton size="sm" className="w-full justify-start bg-purple-600 hover:bg-purple-700 text-white" onClick={() => setLocation('/rights-registration')}>
                  <Shield className="h-4 w-4 mr-2" />
                  Rights Registration
                </ModernButton>
                <ModernButton size="sm" className="w-full justify-start bg-indigo-600 hover:bg-indigo-700 text-white" onClick={() => setLocation('/license-management')}>
                  <FileText className="h-4 w-4 mr-2" />
                  License Management
                </ModernButton>
                <ModernButton size="sm" className="w-full justify-start bg-pink-600 hover:bg-pink-700 text-white" onClick={() => setLocation('/rights-valuation')}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Rights Valuation
                </ModernButton>
                <ModernButton size="sm" className="w-full justify-start bg-cyan-600 hover:bg-cyan-700 text-white" onClick={() => setLocation('/ip-transfer')}>
                  <ArrowRightLeft className="h-4 w-4 mr-2" />
                  IP Transfer
                </ModernButton>
              </CardContent>
            </ModernCard>

            <ModernCard variant="kewps">
              <CardHeader>
                <CardTitle className="text-green-700">Store Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">KEW.PS Compliance</span>
                    <span className="text-sm font-bold">{dashboardStats.compliance.kewPsCompliance}%</span>
                  </div>
                  <Progress value={dashboardStats.compliance.kewPsCompliance} className="h-2" />
                </div>
                <div className="pt-2 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Pending Receipts</span>
                    <ModernBadge variant="warning" size="sm">{dashboardStats.inventory.pendingReceipt}</ModernBadge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Critical Stock</span>
                    <ModernBadge variant="error" size="sm">{dashboardStats.inventory.outOfStock}</ModernBadge>
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <ModernCard variant="metric">
              <CardHeader>
                <CardTitle>System Performance</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Asset Tracking Accuracy</span>
                    <span className="text-sm font-bold">99.2%</span>
                  </div>
                  <Progress value={99.2} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Form Completion Rate</span>
                    <span className="text-sm font-bold">96.8%</span>
                  </div>
                  <Progress value={96.8} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Data Quality Score</span>
                    <span className="text-sm font-bold">94.5%</span>
                  </div>
                  <Progress value={94.5} className="h-2" />
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard variant="metric">
              <CardHeader>
                <CardTitle>Compliance Metrics</CardTitle>
                <CardDescription>Regulatory compliance status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{dashboardStats.compliance.kewPaCompliance}%</div>
                    <div className="text-sm text-gray-600">KEW.PA</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{dashboardStats.compliance.kewPsCompliance}%</div>
                    <div className="text-sm text-gray-600">KEW.PS</div>
                  </div>
                </div>
                <div className="pt-4 border-t space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Audit Ready Forms</span>
                    <ModernBadge variant="success" size="sm">847</ModernBadge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Pending Reviews</span>
                    <ModernBadge variant="warning" size="sm">{dashboardStats.compliance.pendingForms}</ModernBadge>
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}