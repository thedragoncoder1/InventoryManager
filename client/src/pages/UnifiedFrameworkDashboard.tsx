import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { useLocation } from "wouter";
import {
  Building2,
  Package,
  ClipboardCheck,
  Search,
  Settings,
  ArrowRightLeft,
  TrendingUp,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  Shield,
  Calendar,
  MapPin,
  DollarSign,
  Truck,
  Activity,
  Target,
  Award
} from "lucide-react";

type Framework = 'kewpa' | 'kewps';

export default function UnifiedFrameworkDashboard() {
  const [framework, setFramework] = useState<Framework>('kewpa');
  const [, setLocation] = useLocation();

  // Fetch data for both frameworks
  const { data: assets } = useQuery({
    queryKey: ['/api/assets'],
    queryFn: async () => {
      const response = await fetch('/api/assets');
      if (!response.ok) throw new Error('Failed to fetch assets');
      return response.json();
    }
  });

  const { data: inventory } = useQuery({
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

  // Calculate statistics based on framework
  const getFrameworkStats = () => {
    if (framework === 'kewpa') {
      return {
        total: assets?.length || 0,
        active: assets?.filter((asset: any) => asset.status === 'active').length || 0,
        needMaintenance: assets?.filter((asset: any) => asset.condition === 'poor').length || 0,
        totalValue: assets?.reduce((sum: number, asset: any) => sum + parseFloat(asset.cost || 0), 0) || 0,
        pendingInspection: assets?.filter((asset: any) => asset.status === 'pending_inspection').length || 0,
        compliance: 94
      };
    } else {
      return {
        total: inventory?.length || 0,
        inStock: inventory?.filter((item: any) => item.quantity > item.reorderLevel).length || 0,
        lowStock: inventory?.filter((item: any) => item.quantity <= item.reorderLevel && item.quantity > 0).length || 0,
        outOfStock: inventory?.filter((item: any) => item.quantity === 0).length || 0,
        totalValue: inventory?.reduce((sum: number, item: any) => sum + (parseFloat(item.price || 0) * item.quantity), 0) || 0,
        compliance: 98
      };
    }
  };

  const stats = getFrameworkStats();

  const getFrameworkConfig = () => {
    if (framework === 'kewpa') {
      return {
        title: "KEW.PA Asset Management",
        subtitle: "Malaysian Government Fixed Asset Management Framework",
        framework: "kewpa" as const,
        color: "blue",
        badges: [
          { text: "KEW.PA", variant: "kewpa" as const },
          { text: "Fixed Assets", variant: "info" as const }
        ],
        modules: [
          {
            title: "Asset Registration",
            description: "KEW.PA-1, KEW.PA-2, KEW.PA-3",
            icon: <ClipboardCheck className="h-6 w-6" />,
            path: "/asset-registration",
            color: "bg-blue-500",
            status: "Active"
          },
          {
            title: "Asset Inspection",
            description: "KEW.PA-11, KEW.PA-12, KEW.PA-13",
            icon: <Search className="h-6 w-6" />,
            path: "/asset-inspection",
            color: "bg-green-500",
            status: "Active"
          },
          {
            title: "Asset Maintenance",
            description: "KEW.PA-14, KEW.PA-15, KEW.PA-16",
            icon: <Settings className="h-6 w-6" />,
            path: "/asset-maintenance",
            color: "bg-orange-500",
            status: "Active"
          },
          {
            title: "Asset Movement",
            description: "KEW.PA-9, KEW.PA-17, KEW.PA-18",
            icon: <ArrowRightLeft className="h-6 w-6" />,
            path: "/asset-movement",
            color: "bg-purple-500",
            status: "Active"
          },
          {
            title: "Asset Verification",
            description: "Annual verification process",
            icon: <Shield className="h-6 w-6" />,
            path: "/asset-verification",
            color: "bg-indigo-500",
            status: "Active"
          },
          {
            title: "Asset Search",
            description: "Advanced search and filters",
            icon: <Search className="h-6 w-6" />,
            path: "/asset-search",
            color: "bg-teal-500",
            status: "Active"
          }
        ],
        metrics: [
          { label: "Total Assets", value: stats.total, icon: Building2, color: "text-blue-600" },
          { label: "Active Assets", value: stats.active, icon: CheckCircle, color: "text-green-600" },
          { label: "Need Maintenance", value: stats.needMaintenance, icon: AlertTriangle, color: "text-amber-600" },
          { label: "Total Value", value: `RM ${stats.totalValue.toLocaleString()}`, icon: DollarSign, color: "text-gray-600" }
        ]
      };
    } else {
      return {
        title: "KEW.PS Store Management",
        subtitle: "Malaysian Government Store and Inventory Management Framework",
        framework: "kewps" as const,
        color: "green",
        badges: [
          { text: "KEW.PS", variant: "kewps" as const },
          { text: "Store Items", variant: "info" as const }
        ],
        modules: [
          {
            title: "Store Receipt",
            description: "KEW.PS-1, KEW.PS-2",
            icon: <Package className="h-6 w-6" />,
            path: "/store-management-kewps",
            color: "bg-green-500",
            status: "Active"
          },
          {
            title: "Stock Register",
            description: "KEW.PS-3, KEW.PS-4, KEW.PS-5",
            icon: <FileText className="h-6 w-6" />,
            path: "/inventory",
            color: "bg-blue-500",
            status: "Active"
          },
          {
            title: "Stock Issuance",
            description: "KEW.PS-7, KEW.PS-8, KEW.PS-9",
            icon: <ArrowRightLeft className="h-6 w-6" />,
            path: "/store-management-kewps",
            color: "bg-purple-500",
            status: "Active"
          },
          {
            title: "Store Verification",
            description: "KEW.PS-10, KEW.PS-11, KEW.PS-12, KEW.PS-13",
            icon: <Shield className="h-6 w-6" />,
            path: "/store-management-kewps",
            color: "bg-indigo-500",
            status: "Active"
          },
          {
            title: "Supplier Management",
            description: "Vendor and supplier operations",
            icon: <Truck className="h-6 w-6" />,
            path: "/suppliers",
            color: "bg-orange-500",
            status: "Active"
          },
          {
            title: "Stock Analytics",
            description: "Inventory reports and analytics",
            icon: <BarChart3 className="h-6 w-6" />,
            path: "/roadmap-analysis",
            color: "bg-teal-500",
            status: "Active"
          }
        ],
        metrics: [
          { label: "Total Items", value: stats.total, icon: Package, color: "text-green-600" },
          { label: "In Stock", value: stats.inStock, icon: CheckCircle, color: "text-green-600" },
          { label: "Low Stock", value: stats.lowStock, icon: AlertTriangle, color: "text-amber-600" },
          { label: "Out of Stock", value: stats.outOfStock, icon: AlertTriangle, color: "text-red-600" }
        ]
      };
    }
  };

  const config = getFrameworkConfig();

  return (
    <div className="space-y-6">
      <ModernHeader
        title={config.title}
        subtitle={config.subtitle}
        framework={config.framework}
        badges={config.badges}
      >
        <Select value={framework} onValueChange={(value: Framework) => setFramework(value)}>
          <SelectTrigger className="w-48 bg-white/20 border-white/30 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="kewpa">KEW.PA - Assets</SelectItem>
            <SelectItem value="kewps">KEW.PS - Store</SelectItem>
          </SelectContent>
        </Select>
      </ModernHeader>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="modules">Modules</TabsTrigger>
          <TabsTrigger value="activity">Recent Activity</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {config.metrics.map((metric, index) => (
              <ModernCard key={index} variant={config.framework} className="dashboard-widget">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{metric.label}</CardTitle>
                  <metric.icon className={`h-4 w-4 ${metric.color}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                </CardContent>
              </ModernCard>
            ))}
          </div>

          {/* Quick Access Modules */}
          <ModernCard variant={config.framework}>
            <CardHeader>
              <CardTitle>Quick Access</CardTitle>
              <CardDescription>Most frequently used {config.title.split(' ')[0]} modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {config.modules.slice(0, 6).map((module, index) => (
                  <ModernButton
                    key={index}
                    variant={config.framework}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                    onClick={() => setLocation(module.path)}
                  >
                    {module.icon}
                    <div className="text-center">
                      <div className="font-medium text-sm">{module.title}</div>
                      <div className="text-xs opacity-80">{module.description}</div>
                    </div>
                  </ModernButton>
                ))}
              </div>
            </CardContent>
          </ModernCard>

          {/* Compliance Status */}
          <div className="grid gap-6 md:grid-cols-2">
            <ModernCard variant={config.framework}>
              <CardHeader>
                <CardTitle>Compliance Status</CardTitle>
                <CardDescription>{config.title} framework compliance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Overall Compliance</span>
                    <span className="text-sm font-bold">{stats.compliance}%</span>
                  </div>
                  <Progress value={stats.compliance} className="h-2" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-center pt-4 border-t">
                  <div>
                    <div className="text-lg font-bold text-green-600">142</div>
                    <div className="text-xs text-gray-600">Completed Forms</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-amber-600">8</div>
                    <div className="text-xs text-gray-600">Pending Actions</div>
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard variant={config.framework}>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Data Accuracy</span>
                    <span className="text-sm font-bold">98.5%</span>
                  </div>
                  <Progress value={98.5} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Process Efficiency</span>
                    <span className="text-sm font-bold">96.2%</span>
                  </div>
                  <Progress value={96.2} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">User Satisfaction</span>
                    <span className="text-sm font-bold">94.8%</span>
                  </div>
                  <Progress value={94.8} className="h-2" />
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        <TabsContent value="modules" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {config.modules.map((module, index) => (
              <ModernCard key={index} variant={config.framework} interactive onClick={() => setLocation(module.path)}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg text-white ${module.color}`}>
                      {module.icon}
                    </div>
                    <ModernBadge variant="success" size="sm">{module.status}</ModernBadge>
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                  <CardDescription>{module.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <ModernButton variant={config.framework} size="sm">
                      Open Module
                    </ModernButton>
                    <Button variant="outline" size="sm">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <ModernCard variant={config.framework}>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest {config.title.toLowerCase()} operations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  action: framework === 'kewpa' ? 'Asset A001 registered' : 'Stock item S001 received',
                  time: '2 hours ago',
                  form: framework === 'kewpa' ? 'KEW.PA-1' : 'KEW.PS-1',
                  status: 'completed'
                },
                {
                  action: framework === 'kewpa' ? 'Inspection completed for A045' : 'Stock issuance processed',
                  time: '4 hours ago',
                  form: framework === 'kewpa' ? 'KEW.PA-11' : 'KEW.PS-7',
                  status: 'completed'
                },
                {
                  action: framework === 'kewpa' ? 'Maintenance scheduled for A032' : 'Low stock alert generated',
                  time: '6 hours ago',
                  form: framework === 'kewpa' ? 'KEW.PA-14' : 'System Alert',
                  status: 'pending'
                },
                {
                  action: framework === 'kewpa' ? 'Asset movement approved' : 'Store verification initiated',
                  time: '1 day ago',
                  form: framework === 'kewpa' ? 'KEW.PA-9' : 'KEW.PS-10',
                  status: 'in-progress'
                }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between border-b pb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      config.framework === 'kewpa' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                    }`}>
                      <Activity className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ModernBadge variant={config.framework} size="sm">{activity.form}</ModernBadge>
                    <ModernBadge 
                      status={activity.status as any}
                      size="sm"
                    >
                      {activity.status}
                    </ModernBadge>
                  </div>
                </div>
              ))}
            </CardContent>
          </ModernCard>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <ModernCard variant={config.framework}>
              <CardHeader>
                <CardTitle>Regulatory Compliance</CardTitle>
                <CardDescription>Government framework adherence</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Form Completion Rate</span>
                    <span className="text-sm font-bold">96.8%</span>
                  </div>
                  <Progress value={96.8} className="h-2" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Documentation Quality</span>
                    <span className="text-sm font-bold">94.2%</span>
                  </div>
                  <Progress value={94.2} className="h-2" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Audit Readiness</span>
                    <span className="text-sm font-bold">98.1%</span>
                  </div>
                  <Progress value={98.1} className="h-2" />
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard variant={config.framework}>
              <CardHeader>
                <CardTitle>Compliance Actions</CardTitle>
                <CardDescription>Required actions and deadlines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Monthly verification due</p>
                    <p className="text-xs text-gray-600">Due in 5 days</p>
                  </div>
                  <ModernBadge variant="warning" size="sm">Pending</ModernBadge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Annual audit preparation</p>
                    <p className="text-xs text-gray-600">Due in 2 weeks</p>
                  </div>
                  <ModernBadge variant="info" size="sm">Scheduled</ModernBadge>
                </div>
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Quarterly report submitted</p>
                    <p className="text-xs text-gray-600">Completed yesterday</p>
                  </div>
                  <ModernBadge variant="success" size="sm">Completed</ModernBadge>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}