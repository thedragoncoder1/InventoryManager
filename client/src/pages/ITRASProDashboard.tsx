import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useLocation } from "wouter";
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
  MapPin
} from "lucide-react";

export default function InfoTDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // Mock data for dashboard metrics
  const dashboardStats = {
    assets: {
      total: 1247,
      capital: 856,
      lowValue: 391,
      pendingInspection: 23,
      maintenance: 8
    },
    inventory: {
      totalItems: 2834,
      lowStock: 47,
      expired: 12,
      pendingReceipt: 15
    },
    compliance: {
      kewPaCompliance: 94,
      kewPsCompliance: 98,
      pendingForms: 6,
      overdueActions: 2
    },
    workflow: {
      activeWorkflows: 18,
      completedToday: 12,
      pendingApprovals: 5
    }
  };

  const quickStats = [
    {
      title: "Total Assets",
      value: dashboardStats.assets.total.toLocaleString(),
      subtitle: `${dashboardStats.assets.capital} Capital • ${dashboardStats.assets.lowValue} Low-Value`,
      icon: Building2,
      color: "blue",
      trend: "+5.2%"
    },
    {
      title: "Inventory Items",
      value: dashboardStats.inventory.totalItems.toLocaleString(),
      subtitle: `${dashboardStats.inventory.lowStock} Low Stock • ${dashboardStats.inventory.expired} Expired`,
      icon: Package,
      color: "green",
      trend: "+2.1%"
    },
    {
      title: "KEW.PA Compliance",
      value: `${dashboardStats.compliance.kewPaCompliance}%`,
      subtitle: `${dashboardStats.compliance.pendingForms} Pending Forms`,
      icon: Shield,
      color: "blue",
      trend: "+1.2%"
    },
    {
      title: "KEW.PS Compliance",
      value: `${dashboardStats.compliance.kewPsCompliance}%`,
      subtitle: `${dashboardStats.compliance.overdueActions} Overdue Actions`,
      icon: FileText,
      color: "green",
      trend: "+0.8%"
    }
  ];

  const recentActivity = [
    {
      type: "asset",
      action: "Asset Registration",
      item: "Laptop Computer - HP EliteBook",
      user: "Ahmad Rahman",
      time: "15 minutes ago",
      status: "completed"
    },
    {
      type: "inventory",
      action: "Stock Receipt",
      item: "Office Supplies - Paper A4",
      user: "Siti Aminah",
      time: "1 hour ago",
      status: "pending"
    },
    {
      type: "inspection",
      action: "Asset Inspection",
      item: "Vehicle - Toyota Vios",
      user: "Mohd Hafiz",
      time: "2 hours ago",
      status: "in-progress"
    },
    {
      type: "form",
      action: "KEW.PA-12 Generated",
      item: "Annual Inspection Certificate",
      user: "Dr. Faridah",
      time: "3 hours ago",
      status: "completed"
    }
  ];

  const pendingTasks = [
    {
      title: "Asset Inspection Due",
      description: "23 assets require quarterly inspection",
      priority: "high",
      dueDate: "Tomorrow",
      action: () => setLocation("/asset-inspection")
    },
    {
      title: "Maintenance Requests",
      description: "8 maintenance requests pending approval",
      priority: "medium",
      dueDate: "This week",
      action: () => setLocation("/asset-maintenance")
    },
    {
      title: "Stock Verification",
      description: "Annual store verification overdue",
      priority: "high",
      dueDate: "Overdue",
      action: () => setLocation("/store-verification")
    },
    {
      title: "Form Generation",
      description: "6 KEW.PS forms pending completion",
      priority: "low",
      dueDate: "Next week",
      action: () => setLocation("/store-management-kewps")
    }
  ];

  const getStatColor = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-emerald-500 to-emerald-600",
      red: "from-red-500 to-red-600",
      yellow: "from-yellow-500 to-yellow-600"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
      medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
      low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-700 p-8 text-white">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {user?.fullName || user?.username}!
              </h1>
              <p className="text-blue-100 text-lg">
                Integrated Treasury & Asset Management System
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <Badge className="bg-white/20 text-white border-white/30">
                  <Shield className="w-3 h-3 mr-1" />
                  {user?.role}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <MapPin className="w-3 h-3 mr-1" />
                  {user?.department}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  <Calendar className="w-3 h-3 mr-1" />
                  {new Date().toLocaleDateString()}
                </Badge>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="w-32 h-32 bg-white/10 rounded-2xl flex items-center justify-center">
                <Activity className="w-16 h-16 text-white/80" />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32" />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${getStatColor(stat.color)}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="outline" className="text-green-600">
                    {stat.trend}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-xs text-gray-500">{stat.subtitle}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Recent Activity</span>
                  </CardTitle>
                  <CardDescription>Latest system activities and updates</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                    <div className={`p-2 rounded-lg ${
                      activity.status === 'completed' ? 'bg-green-100 text-green-600' :
                      activity.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {activity.type === 'asset' ? <Building2 className="h-4 w-4" /> :
                       activity.type === 'inventory' ? <Package className="h-4 w-4" /> :
                       activity.type === 'inspection' ? <CheckCircle className="h-4 w-4" /> :
                       <FileText className="h-4 w-4" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <p className="text-xs text-gray-600">{activity.item}</p>
                      <p className="text-xs text-gray-500">by {activity.user} • {activity.time}</p>
                    </div>
                    <Badge className={
                      activity.status === 'completed' ? 'bg-green-100 text-green-800' :
                      activity.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }>
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Tasks */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Pending Tasks</span>
              </CardTitle>
              <CardDescription>Actions requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingTasks.map((task, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{task.title}</h4>
                        <p className="text-xs text-gray-600">{task.description}</p>
                      </div>
                      <Badge className={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Due: {task.dueDate}</span>
                      <Button size="sm" variant="outline" onClick={task.action}>
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Compliance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-blue-600" />
              <span>KEW.PA Compliance</span>
            </CardTitle>
            <CardDescription>Asset Management Compliance Status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Compliance</span>
                <span className="text-2xl font-bold text-blue-600">{dashboardStats.compliance.kewPaCompliance}%</span>
              </div>
              <Progress value={dashboardStats.compliance.kewPaCompliance} className="h-2" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Assets Registered</p>
                  <p className="font-semibold">{dashboardStats.assets.total}</p>
                </div>
                <div>
                  <p className="text-gray-600">Pending Inspection</p>
                  <p className="font-semibold">{dashboardStats.assets.pendingInspection}</p>
                </div>
              </div>
              <Button className="w-full" onClick={() => setLocation('/kewpa')}>
                View KEW.PA Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Package className="h-5 w-5 text-emerald-600" />
              <span>KEW.PS Compliance</span>
            </CardTitle>
            <CardDescription>Store Management Compliance Status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Overall Compliance</span>
                <span className="text-2xl font-bold text-emerald-600">{dashboardStats.compliance.kewPsCompliance}%</span>
              </div>
              <Progress value={dashboardStats.compliance.kewPsCompliance} className="h-2" />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Items Managed</p>
                  <p className="font-semibold">{dashboardStats.inventory.totalItems}</p>
                </div>
                <div>
                  <p className="text-gray-600">Low Stock Items</p>
                  <p className="font-semibold">{dashboardStats.inventory.lowStock}</p>
                </div>
              </div>
              <Button className="w-full" onClick={() => setLocation('/kewps')}>
                View KEW.PS Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Quick Actions</span>
          </CardTitle>
          <CardDescription>Frequently used functions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Building2, label: "Register Asset", href: "/asset-registration-kewpa" },
              { icon: Package, label: "Add Inventory", href: "/inventory?action=add" },
              { icon: CheckCircle, label: "Asset Inspection", href: "/asset-inspection" },
              { icon: FileText, label: "Generate Forms", href: "/store-management-kewps" }
            ].map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="h-20 flex flex-col space-y-2"
                  onClick={() => setLocation(action.href)}
                >
                  <Icon className="h-6 w-6" />
                  <span className="text-xs">{action.label}</span>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}