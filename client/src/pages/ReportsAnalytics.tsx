import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { ModernButton } from "@/components/shared/ModernButton";
import { 
  FileText, 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Download, 
  Calendar, 
  Filter, 
  Eye, 
  Print, 
  Share2,
  DollarSign,
  Package,
  Database,
  CheckCircle,
  AlertTriangle,
  Clock,
  Users,
  Building2,
  Truck,
  Settings,
  Globe,
  Activity
} from "lucide-react";

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: "assets" | "inventory" | "compliance" | "financial" | "operational";
  framework: "kewpa" | "kewps" | "general";
  icon: React.ReactNode;
  isGovernment?: boolean;
}

interface ReportData {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "stable";
  color?: string;
}

export default function ReportsAnalytics() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedDateRange, setSelectedDateRange] = useState("month");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const reportTemplates: ReportTemplate[] = [
    // KEW.PA Asset Reports
    {
      id: "asset_register",
      name: "Asset Register Report",
      description: "Complete listing of all registered assets (KEW.PA-1)",
      category: "assets",
      framework: "kewpa",
      icon: <Package className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "asset_valuation",
      name: "Asset Valuation Report",
      description: "Current and depreciated values of assets",
      category: "financial",
      framework: "kewpa",
      icon: <DollarSign className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "asset_movement",
      name: "Asset Movement Report",
      description: "Asset transfers and location changes (KEW.PA-9)",
      category: "operational",
      framework: "kewpa",
      icon: <Truck className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "asset_inspection",
      name: "Asset Inspection Report",
      description: "Inspection schedules and findings (KEW.PA-11, 12, 13)",
      category: "compliance",
      framework: "kewpa",
      icon: <Eye className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "asset_maintenance",
      name: "Asset Maintenance Report",
      description: "Maintenance history and schedules (KEW.PA-14, 15, 16)",
      category: "operational",
      framework: "kewpa",
      icon: <Settings className="h-5 w-5" />,
      isGovernment: true
    },
    
    // KEW.PS Store Reports
    {
      id: "stock_register",
      name: "Stock Register Report",
      description: "Complete inventory listing (KEW.PS-3, 4, 5)",
      category: "inventory",
      framework: "kewps",
      icon: <Database className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "stock_valuation",
      name: "Stock Valuation Report",
      description: "Inventory value analysis and costing",
      category: "financial",
      framework: "kewps",
      icon: <DollarSign className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "stock_movement",
      name: "Stock Movement Report",
      description: "Stock receipts and issuances (KEW.PS-1, 2, 7, 8, 9)",
      category: "operational",
      framework: "kewps",
      icon: <Truck className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "stock_verification",
      name: "Stock Verification Report",
      description: "Store verification findings (KEW.PS-10, 11, 12, 13)",
      category: "compliance",
      framework: "kewps",
      icon: <CheckCircle className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "supplier_analysis",
      name: "Supplier Analysis Report",
      description: "Supplier performance and procurement analysis",
      category: "operational",
      framework: "kewps",
      icon: <Building2 className="h-5 w-5" />,
      isGovernment: false
    },

    // Compliance Reports
    {
      id: "kewpa_compliance",
      name: "KEW.PA Compliance Report",
      description: "Asset management compliance status",
      category: "compliance",
      framework: "kewpa",
      icon: <CheckCircle className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "kewps_compliance",
      name: "KEW.PS Compliance Report",
      description: "Store management compliance status",
      category: "compliance",
      framework: "kewps",
      icon: <CheckCircle className="h-5 w-5" />,
      isGovernment: true
    },
    {
      id: "audit_trail",
      name: "Audit Trail Report",
      description: "Complete system activity log",
      category: "compliance",
      framework: "general",
      icon: <Activity className="h-5 w-5" />,
      isGovernment: true
    },

    // Operational Reports
    {
      id: "user_activity",
      name: "User Activity Report",
      description: "User access and activity analysis",
      category: "operational",
      framework: "general",
      icon: <Users className="h-5 w-5" />,
      isGovernment: false
    },
    {
      id: "system_performance",
      name: "System Performance Report",
      description: "System usage and performance metrics",
      category: "operational",
      framework: "general",
      icon: <BarChart3 className="h-5 w-5" />,
      isGovernment: false
    }
  ];

  const dashboardData: ReportData[] = [
    { title: "Total Assets", value: "RM 2,450,000", change: "+5.2%", trend: "up", color: "text-blue-600" },
    { title: "Total Inventory", value: "RM 185,340", change: "-2.1%", trend: "down", color: "text-green-600" },
    { title: "Compliance Score", value: "94%", change: "+1.5%", trend: "up", color: "text-purple-600" },
    { title: "Active Users", value: "24", change: "+3", trend: "up", color: "text-amber-600" },
    { title: "Pending Tasks", value: "18", change: "-5", trend: "down", color: "text-red-600" },
    { title: "Reports Generated", value: "127", change: "+12", trend: "up", color: "text-indigo-600" }
  ];

  const getFrameworkColor = (framework: string) => {
    switch (framework) {
      case "kewpa": return "border-l-4 border-l-blue-500 bg-blue-50";
      case "kewps": return "border-l-4 border-l-green-500 bg-green-50";
      default: return "border-l-4 border-l-gray-300 bg-gray-50";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "assets": return <Package className="h-4 w-4" />;
      case "inventory": return <Database className="h-4 w-4" />;
      case "compliance": return <CheckCircle className="h-4 w-4" />;
      case "financial": return <DollarSign className="h-4 w-4" />;
      case "operational": return <BarChart3 className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const filteredReports = reportTemplates.filter(report => 
    selectedCategory === "all" || report.category === selectedCategory
  );

  const generateReport = (reportId: string) => {
    console.log(`Generating report: ${reportId}`);
    // Here you would implement the actual report generation logic
  };

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Reports & Analytics"
        subtitle="Comprehensive reporting and data analysis for government compliance"
        badges={[
          { text: "Government Compliant", variant: "success" },
          { text: `${reportTemplates.length} Reports`, variant: "secondary" },
          { text: "KEW.PA/KEW.PS", variant: "info" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports">Report Templates</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="custom">Custom Reports</TabsTrigger>
        </TabsList>

        {/* Overview Dashboard */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dashboardData.map((data, index) => (
              <ModernCard key={index}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium">{data.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className={`text-2xl font-bold ${data.color}`}>
                      {data.value}
                    </div>
                    {data.change && (
                      <div className={`flex items-center gap-1 text-sm ${
                        data.trend === 'up' ? 'text-green-600' : 
                        data.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        <TrendingUp className={`h-3 w-3 ${
                          data.trend === 'down' ? 'rotate-180' : ''
                        }`} />
                        {data.change}
                      </div>
                    )}
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>

          {/* Quick Report Generation */}
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Quick Report Generation
              </CardTitle>
              <CardDescription>Generate commonly used reports with one click</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: "Asset Summary", framework: "KEW.PA", color: "blue" },
                  { name: "Inventory Status", framework: "KEW.PS", color: "green" },
                  { name: "Compliance Overview", framework: "Both", color: "purple" },
                  { name: "Monthly Activity", framework: "General", color: "amber" }
                ].map((report, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="h-5 w-5 text-gray-600" />
                      <Badge variant="outline" size="sm">{report.framework}</Badge>
                    </div>
                    <h4 className="font-medium text-sm">{report.name}</h4>
                    <ModernButton size="sm" className="mt-2 w-full">
                      <Download className="h-3 w-3 mr-1" />
                      Generate
                    </ModernButton>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>

          {/* Recent Reports */}
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recently Generated Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { name: "Asset Register Report", date: "2025-07-07", user: "Ahmad Ali", type: "KEW.PA" },
                  { name: "Stock Valuation Report", date: "2025-07-06", user: "Siti Nurhaliza", type: "KEW.PS" },
                  { name: "Compliance Summary", date: "2025-07-05", user: "Muhammad Farid", type: "General" },
                  { name: "Monthly Activity Report", date: "2025-07-04", user: "Fatimah Hassan", type: "General" }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium text-sm">{report.name}</h4>
                      <p className="text-xs text-gray-500">Generated by {report.user} on {report.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" size="sm">{report.type}</Badge>
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Report Templates */}
        <TabsContent value="reports" className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="assets">Asset Reports</SelectItem>
                  <SelectItem value="inventory">Inventory Reports</SelectItem>
                  <SelectItem value="compliance">Compliance Reports</SelectItem>
                  <SelectItem value="financial">Financial Reports</SelectItem>
                  <SelectItem value="operational">Operational Reports</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <ModernButton>
              <Plus className="h-4 w-4 mr-2" />
              Create Custom Report
            </ModernButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReports.map((report) => (
              <ModernCard key={report.id} className={getFrameworkColor(report.framework)}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {report.icon}
                      <Badge 
                        variant={report.framework === 'kewpa' ? 'default' : report.framework === 'kewps' ? 'secondary' : 'outline'} 
                        size="sm"
                      >
                        {report.framework.toUpperCase()}
                      </Badge>
                    </div>
                    {report.isGovernment && (
                      <Badge variant="destructive" size="sm">
                        Official
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-sm font-medium">{report.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{report.description}</p>
                  <div className="flex items-center gap-2 mb-3">
                    {getCategoryIcon(report.category)}
                    <span className="text-xs text-gray-500 capitalize">{report.category}</span>
                  </div>
                  <div className="flex gap-2">
                    <ModernButton 
                      size="sm" 
                      className="flex-1"
                      onClick={() => generateReport(report.id)}
                    >
                      <Download className="h-3 w-3 mr-1" />
                      Generate
                    </ModernButton>
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Data Analytics Dashboard
              </CardTitle>
              <CardDescription>Visual analytics and trend analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-8 bg-gray-50 border rounded-lg text-center">
                <PieChart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Analytics Dashboard</h3>
                <p className="text-gray-600">
                  Interactive charts and graphs will be displayed here showing asset trends, 
                  inventory patterns, compliance metrics, and system usage analytics.
                </p>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Compliance Reports */}
        <TabsContent value="compliance" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Government Compliance Reports
              </CardTitle>
              <CardDescription>Official reports for government audit and compliance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900">KEW.PA Compliance Status</h4>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Asset Registration</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">100%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Inspection Schedule</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">96%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Maintenance Records</span>
                      <Badge className="text-amber-600 bg-amber-50 border-amber-200" size="sm">89%</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-900">KEW.PS Compliance Status</h4>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Store Register</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">98%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Stock Verification</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">94%</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Receipt Documentation</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">100%</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ModernButton>
                    <Download className="h-4 w-4 mr-2" />
                    Generate KEW.PA Report
                  </ModernButton>
                  <ModernButton variant="secondary">
                    <Download className="h-4 w-4 mr-2" />
                    Generate KEW.PS Report
                  </ModernButton>
                  <Button variant="outline">
                    <Globe className="h-4 w-4 mr-2" />
                    Submit to JPA
                  </Button>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Custom Reports */}
        <TabsContent value="custom" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Custom Report Builder
              </CardTitle>
              <CardDescription>Create custom reports with specific parameters and filters</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Report Name</Label>
                      <Input placeholder="Custom Asset Analysis" />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Data Source</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select data source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="assets">Assets (KEW.PA)</SelectItem>
                          <SelectItem value="inventory">Inventory (KEW.PS)</SelectItem>
                          <SelectItem value="users">Users</SelectItem>
                          <SelectItem value="activities">Activities</SelectItem>
                          <SelectItem value="combined">Combined Data</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Report Format</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pdf">PDF Report</SelectItem>
                          <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                          <SelectItem value="csv">CSV Export</SelectItem>
                          <SelectItem value="dashboard">Live Dashboard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Date Range</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select date range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7days">Last 7 days</SelectItem>
                          <SelectItem value="30days">Last 30 days</SelectItem>
                          <SelectItem value="quarter">This quarter</SelectItem>
                          <SelectItem value="year">This year</SelectItem>
                          <SelectItem value="custom">Custom range</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Filters</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Apply filters" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="location">By Location</SelectItem>
                          <SelectItem value="category">By Category</SelectItem>
                          <SelectItem value="value">By Value Range</SelectItem>
                          <SelectItem value="status">By Status</SelectItem>
                          <SelectItem value="user">By User</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Grouping</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Group by" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">No Grouping</SelectItem>
                          <SelectItem value="department">Department</SelectItem>
                          <SelectItem value="category">Category</SelectItem>
                          <SelectItem value="month">Month</SelectItem>
                          <SelectItem value="quarter">Quarter</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ModernButton>
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Report
                  </ModernButton>
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule
                  </Button>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}