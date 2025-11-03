import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart3, 
  TrendingUp, 
  Shield, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Package,
  Truck,
  Users,
  Globe,
  Activity,
  Zap,
  Building,
  Calendar,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardStats {
  totalAssets: number;
  totalInventoryItems: number;
  totalAssetValue: number;
  totalInventoryValue: number;
  lowStockItems: number;
  recentMovements: any[];
  compliance: {
    kewpaCompliant: boolean;
    kewpsCompliant: boolean;
    lastAudit: string;
    complianceScore: string;
  };
}

interface SystemHealth {
  status: string;
  mode: string;
  database: string;
  features: Record<string, boolean>;
  compliance: {
    kewpaFramework: string;
    kewpsFramework: string;
    lastUpdate: string;
  };
  version: string;
  lastUpdated: string;
}

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["dashboard-stats"],
    queryFn: async () => {
      const response = await fetch("/api/dashboard/stats");
      if (!response.ok) throw new Error("Failed to fetch dashboard stats");
      return response.json();
    },
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  const { data: systemHealth } = useQuery<SystemHealth>({
    queryKey: ["system-health"],
    queryFn: async () => {
      const response = await fetch("/api/system/health");
      if (!response.ok) throw new Error("Failed to fetch system health");
      return response.json();
    },
    refetchInterval: 60000 // Refresh every minute
  });

  const complianceMetrics = [
    {
      title: "KEW.PA Asset Management",
      status: stats?.compliance.kewpaCompliant ? "Active" : "Inactive",
      color: stats?.compliance.kewpaCompliant ? "bg-emerald-500" : "bg-red-500",
      forms: "Forms 1-18 Available",
      icon: Shield
    },
    {
      title: "KEW.PS Store Management", 
      status: stats?.compliance.kewpsCompliant ? "Active" : "Inactive",
      color: stats?.compliance.kewpsCompliant ? "bg-blue-500" : "bg-red-500",
      forms: "Forms 1-36 Available",
      icon: Package
    }
  ];

  const quickStats = [
    {
      title: "Total Assets",
      value: stats?.totalAssets || 0,
      change: "+12%",
      icon: BarChart3,
      color: "text-emerald-600 dark:text-emerald-400"
    },
    {
      title: "Inventory Items",
      value: stats?.totalInventoryItems || 0,
      change: "+8%",
      icon: Package,
      color: "text-blue-600 dark:text-blue-400"
    },
    {
      title: "Asset Value",
      value: `RM ${stats?.totalAssetValue?.toLocaleString() || 0}`,
      change: "+15%",
      icon: DollarSign,
      color: "text-purple-600 dark:text-purple-400"
    },
    {
      title: "Low Stock Alerts",
      value: stats?.lowStockItems || 0,
      change: stats?.lowStockItems ? "-5%" : "0%",
      icon: AlertTriangle,
      color: stats?.lowStockItems ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"
    }
  ];

  if (statsLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-300 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-slate-300 dark:bg-slate-700 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              G-Vet Asset and iStor Management
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mt-1">
              Malaysian Government Compliance Dashboard • KEW.PA & KEW.PS Frameworks
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              {currentTime.toLocaleString('en-MY', { 
                timeZone: 'Asia/Kuala_Lumpur',
                dateStyle: 'medium',
                timeStyle: 'medium'
              })}
            </div>
            <Badge variant="outline" className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
              <Activity className="h-3 w-3 mr-1" />
              System Operational
            </Badge>
          </div>
        </div>

        {/* Malaysian Government Team Information */}
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Maklumat Pasukan Pembangunan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-200" />
                  <span className="font-semibold">Pencipta:</span>
                  <span>En. Alan, PA</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-blue-200" />
                    <span className="font-semibold">Pasukan:</span>
                  </div>
                  <div className="ml-6 space-y-1 text-blue-100">
                    <div>• Pn. Shasha - Pegawai Asset</div>
                    <div>• En. Zul - Unit Stor</div>
                    <div>• En. Aieman - Unit Latihan</div>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-4 w-4 text-blue-200" />
                    <span className="font-semibold">Jabatan:</span>
                  </div>
                  <div className="ml-6 text-blue-100">
                    Jabatan Perkhidmatan Veterinar Negeri Perak
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-200" />
                  <span className="font-semibold">Tarikh Mula:</span>
                  <span>29/09/2024</span>
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <Badge variant="secondary" className="bg-blue-400 bg-opacity-30 text-white">
                KEW.PA/KEW.PS Asset & Store Management System
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{stat.title}</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{stat.value}</p>
                    <p className={cn("text-xs font-medium mt-1", stat.color)}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={cn("p-3 rounded-full bg-slate-100 dark:bg-slate-800")}>
                    <stat.icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {complianceMetrics.map((metric, index) => (
            <Card key={index} className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <div className={cn("p-2 rounded-lg", metric.color.replace('bg-', 'bg-').replace('-500', '-100'), "dark:" + metric.color.replace('bg-', 'bg-').replace('-500', '-900'))}>
                    <metric.icon className={cn("h-5 w-5", metric.color.replace('bg-', 'text-'))} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{metric.title}</CardTitle>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{metric.forms}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge 
                    variant={metric.status === "Active" ? "default" : "destructive"}
                    className={metric.status === "Active" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300" : ""}
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {metric.status}
                  </Badge>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">100%</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">Compliance Score</div>
                  </div>
                </div>
                <Progress value={100} className="mt-3" />
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Analytics */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="assets">Assets</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    Asset Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { category: "Computer Equipment", count: 45, percentage: 60 },
                      { category: "Furniture", count: 18, percentage: 24 },
                      { category: "Vehicles", count: 8, percentage: 11 },
                      { category: "Other Assets", count: 4, percentage: 5 }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-slate-900 dark:text-slate-100">{item.category}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-300">{item.count} items</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Progress value={item.percentage} className="w-20" />
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-8">
                            {item.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-green-600" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { action: "Asset Registered", item: "Dell OptiPlex 7090", time: "2 min ago", type: "success" },
                      { action: "Stock Updated", item: "A4 Copy Paper", time: "15 min ago", type: "info" },
                      { action: "Inspection Due", item: "Toyota Camry", time: "1 hour ago", type: "warning" },
                      { action: "Transfer Approved", item: "Office Chair", time: "3 hours ago", type: "success" }
                    ].map((activity, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className={cn(
                          "p-1 rounded-full mt-1",
                          activity.type === "success" ? "bg-emerald-100 dark:bg-emerald-900" :
                          activity.type === "warning" ? "bg-amber-100 dark:bg-amber-900" :
                          "bg-blue-100 dark:bg-blue-900"
                        )}>
                          <div className={cn(
                            "h-2 w-2 rounded-full",
                            activity.type === "success" ? "bg-emerald-500" :
                            activity.type === "warning" ? "bg-amber-500" :
                            "bg-blue-500"
                          )} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            {activity.action}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 truncate">
                            {activity.item}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {activity.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="assets">
            <Card className="glass card-hover card-kewpa fade-in">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Asset Management Overview
                </CardTitle>
                <p className="text-slate-600 dark:text-slate-300">
                  Complete asset lifecycle tracking with KEW.PA compliance
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border border-emerald-200/50 dark:border-emerald-700/50 card-hover scale-in stagger-1">
                    <div className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 mb-2">
                      {stats?.totalAssets || 0}
                    </div>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300 font-medium">
                      Total Assets Registered
                    </p>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border border-blue-200/50 dark:border-blue-700/50 card-hover scale-in stagger-2">
                    <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                      RM {stats?.totalAssetValue?.toLocaleString() || 0}
                    </div>
                    <p className="text-sm text-blue-700 dark:text-blue-300 font-medium">
                      Total Asset Value
                    </p>
                  </div>
                  <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border border-purple-200/50 dark:border-purple-700/50 card-hover scale-in stagger-3">
                    <div className="text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                      100%
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      KEW.PA Compliance
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory">
            <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Inventory Management Overview</CardTitle>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Store management with KEW.PS compliance framework
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                      {stats?.totalInventoryItems || 0}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Inventory Items
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                      RM {stats?.totalInventoryValue?.toLocaleString() || 0}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Total Inventory Value
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                      {stats?.lowStockItems || 0}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                      Low Stock Alerts
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compliance">
            <div className="space-y-6">
              <Card className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-emerald-600" />
                    Government Compliance Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        KEW.PA Asset Framework
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Asset Registration (KEW.PA-1)</span>
                          <Badge variant="outline" className="text-emerald-700 bg-emerald-100 dark:bg-emerald-900 dark:text-emerald-300">
                            Active
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Asset Movement (KEW.PA-9)</span>
                          <Badge variant="outline" className="text-emerald-700 bg-emerald-100 dark:bg-emerald-900 dark:text-emerald-300">
                            Active
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Asset Inspection (KEW.PA-11)</span>
                          <Badge variant="outline" className="text-emerald-700 bg-emerald-100 dark:bg-emerald-900 dark:text-emerald-300">
                            Active
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-3">
                        KEW.PS Store Framework
                      </h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Store Receipt (KEW.PS-1)</span>
                          <Badge variant="outline" className="text-blue-700 bg-blue-100 dark:bg-blue-900 dark:text-blue-300">
                            Active
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Stock Register (KEW.PS-3)</span>
                          <Badge variant="outline" className="text-blue-700 bg-blue-100 dark:bg-blue-900 dark:text-blue-300">
                            Active
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Stock Issue (KEW.PS-8)</span>
                          <Badge variant="outline" className="text-blue-700 bg-blue-100 dark:bg-blue-900 dark:text-blue-300">
                            Active
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 dark:from-blue-400/10 dark:to-purple-400/10 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-600" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80">
                <BarChart3 className="h-5 w-5" />
                <span className="text-sm">Register Asset</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80">
                <Package className="h-5 w-5" />
                <span className="text-sm">Add Inventory</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80">
                <FileText className="h-5 w-5" />
                <span className="text-sm">Generate Report</span>
              </Button>
              <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2 bg-white/50 dark:bg-slate-900/50 hover:bg-white/80 dark:hover:bg-slate-900/80">
                <Users className="h-5 w-5" />
                <span className="text-sm">User Management</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}