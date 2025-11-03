import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  BarChart3,
  FileText,
  Database,
  Globe,
  Activity,
  Eye,
  Shield,
  Settings,
  Truck,
  Building2
} from "lucide-react";

interface DashboardStats {
  totalAssets: number;
  totalInventory: number;
  pendingInspections: number;
  criticalAlerts: number;
  activeUsers: number;
  complianceScore: number;
}

interface QuickAction {
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
  framework?: "kewpa" | "kewps" | "infot" | "general";
}

interface RecentActivity {
  id: string;
  type: "asset" | "inventory" | "inspection" | "maintenance" | "user";
  title: string;
  description: string;
  timestamp: string;
  user: string;
  status: "completed" | "pending" | "warning" | "error";
}

export default function MainDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [stats, setStats] = useState<DashboardStats>({
    totalAssets: 1247,
    totalInventory: 3456,
    pendingInspections: 23,
    criticalAlerts: 5,
    activeUsers: 18,
    complianceScore: 94
  });

  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([
    {
      id: "1",
      type: "asset",
      title: "Asset Registration",
      description: "New laptop registered - KEW.PA-001",
      timestamp: "5 min ago",
      user: "Ahmad Ali",
      status: "completed"
    },
    {
      id: "2",
      type: "inspection",
      title: "Monthly Inspection",
      description: "Building A inspection completed",
      timestamp: "1 hour ago",
      user: "Siti Nurhaliza",
      status: "completed"
    },
    {
      id: "3",
      type: "inventory",
      title: "Stock Alert",
      description: "Low stock for office supplies",
      timestamp: "2 hours ago",
      user: "System",
      status: "warning"
    },
    {
      id: "4",
      type: "maintenance",
      title: "Maintenance Schedule",
      description: "Air conditioning maintenance due",
      timestamp: "3 hours ago",
      user: "Muhammad Farid",
      status: "pending"
    }
  ]);

  const quickActions: QuickAction[] = [
    {
      title: "Register Asset",
      description: "Add new asset (KEW.PA)",
      icon: <Package className="h-6 w-6" />,
      path: "/assets/registration",
      badge: "KEW.PA",
      badgeVariant: "default",
      framework: "kewpa"
    },
    {
      title: "Add Inventory",
      description: "Register store items (KEW.PS)",
      icon: <Database className="h-6 w-6" />,
      path: "/inventory/add",
      badge: "KEW.PS",
      badgeVariant: "secondary",
      framework: "kewps"
    },
    {
      title: "Asset Inspection",
      description: "Conduct asset inspection",
      icon: <Eye className="h-6 w-6" />,
      path: "/assets/inspection",
      badge: "KEW.PA",
      badgeVariant: "default",
      framework: "kewpa"
    },
    {
      title: "Generate Report",
      description: "Create compliance reports",
      icon: <FileText className="h-6 w-6" />,
      path: "/reports",
      badge: "Report",
      badgeVariant: "outline",
      framework: "general"
    },
    {
      title: "Asset Movement",
      description: "Transfer or move assets",
      icon: <Truck className="h-6 w-6" />,
      path: "/assets/movement",
      badge: "KEW.PA",
      badgeVariant: "default",
      framework: "kewpa"
    },
    {
      title: "Store Verification",
      description: "Verify store inventory",
      icon: <CheckCircle className="h-6 w-6" />,
      path: "/inventory/verification",
      badge: "KEW.PS",
      badgeVariant: "secondary",
      framework: "kewps"
    },
    {
      title: "User Management",
      description: "Manage users and roles",
      icon: <Users className="h-6 w-6" />,
      path: "/admin/users",
      badge: "Admin",
      badgeVariant: "destructive",
      framework: "general"
    },
    {
      title: "Form Templates",
      description: "Government forms library",
      icon: <FileText className="h-6 w-6" />,
      path: "/forms",
      badge: "Forms",
      badgeVariant: "outline",
      framework: "general"
    }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Selamat Pagi";
    if (hour < 17) return "Selamat Petang";
    return "Selamat Malam";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-green-600 bg-green-50 border-green-200";
      case "pending": return "text-blue-600 bg-blue-50 border-blue-200";
      case "warning": return "text-amber-600 bg-amber-50 border-amber-200";
      case "error": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getFrameworkColor = (framework?: string) => {
    switch (framework) {
      case "kewpa": return "border-l-4 border-l-blue-500";
      case "kewps": return "border-l-4 border-l-green-500";
      case "infot": return "border-l-4 border-l-amber-500";
      default: return "border-l-4 border-l-gray-300";
    }
  };

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeUsers: Math.max(1, prev.activeUsers + (Math.random() > 0.5 ? 1 : -1)),
        complianceScore: Math.max(85, Math.min(100, prev.complianceScore + (Math.random() - 0.5) * 2))
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <ModernHeader
        title={`${getGreeting()}, ${user?.name || 'User'}`}
        subtitle="G-VET ASSET & iSTOR SYSTEM (KEW.PAS AND KEW.PS)"
        badges={[
          { text: user?.role || "User", variant: "default" },
          { text: `${stats.complianceScore}% Compliance`, variant: stats.complianceScore > 90 ? "success" : "warning" },
          { text: "Live", variant: "info" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="kewpa">KEW.PA Assets</TabsTrigger>
          <TabsTrigger value="kewps">KEW.PS Store</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>

        {/* Overview Dashboard */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Package className="h-4 w-4 text-blue-600" />
                  Total Assets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{stats.totalAssets.toLocaleString()}</div>
                <p className="text-xs text-gray-500">KEW.PA Registered</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Database className="h-4 w-4 text-green-600" />
                  Inventory Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats.totalInventory.toLocaleString()}</div>
                <p className="text-xs text-gray-500">KEW.PS Managed</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-600" />
                  Pending Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">{stats.pendingInspections}</div>
                <p className="text-xs text-gray-500">Require Attention</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Activity className="h-4 w-4 text-purple-600" />
                  Active Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{stats.activeUsers}</div>
                <p className="text-xs text-gray-500">Currently Online</p>
              </CardContent>
            </ModernCard>
          </div>

          {/* Compliance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Compliance Status
                </CardTitle>
                <CardDescription>Government framework compliance overview</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">KEW.PA Compliance</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{width: '96%'}}></div>
                      </div>
                      <span className="text-sm font-bold text-blue-600">96%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">KEW.PS Compliance</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{width: '92%'}}></div>
                      </div>
                      <span className="text-sm font-bold text-green-600">92%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Overall Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-purple-600 h-2 rounded-full" style={{width: `${stats.complianceScore}%`}}></div>
                      </div>
                      <span className="text-sm font-bold text-purple-600">{stats.complianceScore}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                  Critical Alerts
                </CardTitle>
                <CardDescription>Issues requiring immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { title: "Asset Inspection Overdue", count: 3, severity: "high", framework: "KEW.PA" },
                    { title: "Low Stock Alerts", count: 12, severity: "medium", framework: "KEW.PS" },
                    { title: "Maintenance Due", count: 5, severity: "medium", framework: "KEW.PA" },
                    { title: "Form Submissions Pending", count: 8, severity: "low", framework: "General" }
                  ].map((alert, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-sm">{alert.title}</h4>
                        <p className="text-xs text-gray-500">{alert.framework}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={alert.severity === 'high' ? 'destructive' : alert.severity === 'medium' ? 'default' : 'secondary'}
                          size="sm"
                        >
                          {alert.count}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </ModernCard>
          </div>

          {/* Quick Actions */}
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Quick Actions
              </CardTitle>
              <CardDescription>Common tasks and operations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <Link key={index} href={action.path}>
                    <div className={`p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer ${getFrameworkColor(action.framework)}`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          {action.icon}
                        </div>
                        {action.badge && (
                          <Badge variant={action.badgeVariant} size="sm">
                            {action.badge}
                          </Badge>
                        )}
                      </div>
                      <h4 className="font-medium text-sm">{action.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{action.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* KEW.PA Assets Dashboard */}
        <TabsContent value="kewpa" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-blue-600">Capital Assets (≥RM2,000)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">847</div>
                <p className="text-xs text-gray-500">High-value assets</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-blue-600">Low-Value Assets (Under RM2,000)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">400</div>
                <p className="text-xs text-gray-500">General assets</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-blue-600">Inspection Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">96%</div>
                <p className="text-xs text-gray-500">Up to date</p>
              </CardContent>
            </ModernCard>
          </div>

          <ModernCard>
            <CardHeader>
              <CardTitle className="text-blue-600">KEW.PA Asset Management</CardTitle>
              <CardDescription>Fixed asset lifecycle management and compliance tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Asset Registration", description: "KEW.PA-1, 2, 3", path: "/assets/registration", icon: <Package className="h-5 w-5" /> },
                  { title: "Asset Inspection", description: "KEW.PA-11, 12, 13", path: "/assets/inspection", icon: <Eye className="h-5 w-5" /> },
                  { title: "Asset Maintenance", description: "KEW.PA-14, 15, 16", path: "/assets/maintenance", icon: <Settings className="h-5 w-5" /> },
                  { title: "Asset Movement", description: "KEW.PA-9, 17, 18", path: "/assets/movement", icon: <Truck className="h-5 w-5" /> },
                  { title: "Asset Verification", description: "KEW.PA-4, 5, 6", path: "/assets/verification", icon: <CheckCircle className="h-5 w-5" /> },
                  { title: "Asset Reports", description: "Compliance reports", path: "/reports/assets", icon: <FileText className="h-5 w-5" /> }
                ].map((item, index) => (
                  <Link key={index} href={item.path}>
                    <div className="p-4 border border-blue-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer bg-blue-50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                          {item.icon}
                        </div>
                        <Badge variant="default" size="sm">KEW.PA</Badge>
                      </div>
                      <h4 className="font-medium text-sm text-blue-900">{item.title}</h4>
                      <p className="text-xs text-blue-600 mt-1">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* KEW.PS Store Dashboard */}
        <TabsContent value="kewps" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-green-600">Store Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">3,456</div>
                <p className="text-xs text-gray-500">Active inventory</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-green-600">Low Stock Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">12</div>
                <p className="text-xs text-gray-500">Need reorder</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-green-600">Monthly Turnover</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">RM 45,230</div>
                <p className="text-xs text-gray-500">This month</p>
              </CardContent>
            </ModernCard>
          </div>

          <ModernCard>
            <CardHeader>
              <CardTitle className="text-green-600">KEW.PS Store Management</CardTitle>
              <CardDescription>Consumable inventory and store operations management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Store Receipt", description: "KEW.PS-1, 2", path: "/inventory/receipt", icon: <Database className="h-5 w-5" /> },
                  { title: "Stock Register", description: "KEW.PS-3, 4, 5", path: "/inventory/register", icon: <FileText className="h-5 w-5" /> },
                  { title: "Stock Issuance", description: "KEW.PS-7, 8, 9", path: "/inventory/issuance", icon: <Truck className="h-5 w-5" /> },
                  { title: "Store Verification", description: "KEW.PS-10, 11, 12, 13", path: "/inventory/verification", icon: <CheckCircle className="h-5 w-5" /> },
                  { title: "Supplier Management", description: "Vendor relations", path: "/suppliers", icon: <Building2 className="h-5 w-5" /> },
                  { title: "Inventory Reports", description: "Stock reports", path: "/reports/inventory", icon: <BarChart3 className="h-5 w-5" /> }
                ].map((item, index) => (
                  <Link key={index} href={item.path}>
                    <div className="p-4 border border-green-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer bg-green-50">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-green-100 rounded-lg text-green-600">
                          {item.icon}
                        </div>
                        <Badge variant="secondary" size="sm">KEW.PS</Badge>
                      </div>
                      <h4 className="font-medium text-sm text-green-900">{item.title}</h4>
                      <p className="text-xs text-green-600 mt-1">{item.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Recent Activities */}
        <TabsContent value="activities" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Recent Activities
              </CardTitle>
              <CardDescription>Latest system activities and user actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      activity.status === 'completed' ? 'bg-green-500' :
                      activity.status === 'pending' ? 'bg-blue-500' :
                      activity.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                    }`} />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{activity.title}</h4>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-500">by {activity.user} • {activity.timestamp}</p>
                    </div>
                    <Badge className={getStatusColor(activity.status)} size="sm">
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}