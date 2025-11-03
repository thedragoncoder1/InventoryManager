import React, { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  BarChart3,
  FileText,
  CheckCircle,
  Clock,
  Users,
  Building2,
  Warehouse
} from "lucide-react";
import { IStorModuleCard } from "./IStorModuleCard";
import { IStorModules, IStorModule, KEW_PS_FORMS } from "@shared/istor-workflows";
import { InventoryItem } from "@shared/schema";

interface IStorDashboardProps {
  onModuleSelect: (module: IStorModule) => void;
}

export function IStorDashboard({ onModuleSelect }: IStorDashboardProps) {
  const [selectedModule, setSelectedModule] = useState<IStorModule | null>(null);

  // Fetch inventory data for iStor operations
  const { data: inventory, isLoading } = useQuery<InventoryItem[]>({
    queryKey: ['/api/inventory'],
  });

  // Calculate iStor-specific statistics
  const calculateIStorStats = () => {
    if (!inventory) return {
      totalItems: 0,
      lowStockItems: 0,
      outOfStockItems: 0,
      totalValue: 0,
      stockTurnover: 0,
      activeStores: 3
    };

    const totalItems = inventory.length;
    const lowStockItems = inventory.filter(item => 
      item.quantity <= item.reorderLevel && item.quantity > 0
    ).length;
    const outOfStockItems = inventory.filter(item => item.quantity === 0).length;
    const totalValue = inventory.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);

    return {
      totalItems,
      lowStockItems,
      outOfStockItems,
      totalValue,
      stockTurnover: 2.3, // Simulated
      activeStores: 3 // Simulated
    };
  };

  const stats = calculateIStorStats();

  // Get pending KEW.PS forms that need attention
  const getPendingForms = () => {
    return [
      { id: "KEW.PS-10", name: "Annual Store Verification", urgency: "high", dueDate: "2025-01-15" },
      { id: "KEW.PS-13", name: "Stock Verification Report", urgency: "medium", dueDate: "2025-01-20" },
      { id: "KEW.PS-15", name: "Stock Adjustment", urgency: "low", dueDate: "2025-01-25" }
    ];
  };

  const handleModuleClick = (module: IStorModule) => {
    setSelectedModule(module);
    onModuleSelect(module);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "high": return "border-red-200 bg-red-50 text-red-800";
      case "medium": return "border-yellow-200 bg-yellow-50 text-yellow-800";
      case "low": return "border-green-200 bg-green-50 text-green-800";
      default: return "border-gray-200 bg-gray-50 text-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <Package className="h-8 w-8 animate-spin mx-auto mb-2 text-green-600" />
          <p className="text-gray-600">Loading iStor Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* iStor Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">iStor System Dashboard</h1>
            <p className="text-green-100 text-lg">
              Malaysian Government Store Management • KEW.PS Framework
            </p>
            <p className="text-green-200 text-sm mt-1">
              Integrated Treasury & Asset Management System (ITRAS Pro)
            </p>
          </div>
          <div className="text-right">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold">{stats.activeStores}</div>
              <div className="text-sm text-green-100">Active Stores</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stock Items</CardTitle>
            <Package className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalItems}</div>
            <p className="text-xs text-gray-600">Registered in iStor</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alert</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.lowStockItems}</div>
            <p className="text-xs text-gray-600">Require reordering</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Value</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">RM {stats.totalValue.toLocaleString()}</div>
            <p className="text-xs text-gray-600">Total inventory value</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Turnover</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.stockTurnover}x</div>
            <p className="text-xs text-gray-600">Annual turnover rate</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="modules" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="modules">iStor Modules</TabsTrigger>
          <TabsTrigger value="workflows">Active Workflows</TabsTrigger>
          <TabsTrigger value="forms">KEW.PS Forms</TabsTrigger>
          <TabsTrigger value="reports">Reports & Analytics</TabsTrigger>
        </TabsList>

        {/* iStor Modules Tab */}
        <TabsContent value="modules" className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">iStor System Modules</h3>
            <p className="text-gray-600 mb-6">
              Access comprehensive store management modules as per Malaysian Government TPS guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(IStorModules).map((module) => (
              <IStorModuleCard
                key={module}
                module={module}
                onModuleClick={handleModuleClick}
              />
            ))}
          </div>
        </TabsContent>

        {/* Active Workflows Tab */}
        <TabsContent value="workflows" className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Active Store Workflows</h3>
            <p className="text-gray-600 mb-6">
              Monitor ongoing store management processes and pending approvals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pending Forms */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-600" />
                  Pending KEW.PS Forms
                </CardTitle>
                <CardDescription>
                  Forms requiring attention or approval
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {getPendingForms().map((form) => (
                  <div key={form.id} className={`p-3 rounded-lg border ${getUrgencyColor(form.urgency)}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">{form.id}</h4>
                        <p className="text-sm opacity-80">{form.name}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Due: {form.dueDate}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Recent Store Activities
                </CardTitle>
                <CardDescription>
                  Latest store operations and transactions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-green-50">
                    <Package className="h-4 w-4 text-green-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Stock Receipt Processed</p>
                      <p className="text-xs text-gray-600">KEW.PS-1 generated for Office Supplies</p>
                    </div>
                    <span className="text-xs text-gray-500">2h ago</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-blue-50">
                    <FileText className="h-4 w-4 text-blue-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Inter-Store Request</p>
                      <p className="text-xs text-gray-600">KEW.PS-7 approved for IT Equipment</p>
                    </div>
                    <span className="text-xs text-gray-500">4h ago</span>
                  </div>
                  
                  <div className="flex items-center gap-3 p-2 rounded-lg bg-yellow-50">
                    <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Low Stock Alert</p>
                      <p className="text-xs text-gray-600">Reorder level reached for 3 items</p>
                    </div>
                    <span className="text-xs text-gray-500">6h ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* KEW.PS Forms Tab */}
        <TabsContent value="forms" className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">KEW.PS Form Management</h3>
            <p className="text-gray-600 mb-6">
              Generate and manage Malaysian Government store management compliance forms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(KEW_PS_FORMS).slice(0, 12).map((form) => (
              <Card key={form.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-sm font-medium text-green-700">
                      {form.id}
                    </CardTitle>
                    <Badge variant="outline" className="text-xs">
                      Auto-Gen
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <h4 className="font-medium text-sm mb-2">{form.nameEn}</h4>
                  <p className="text-xs text-gray-600 mb-3">{form.name}</p>
                  <div className="flex flex-wrap gap-1">
                    {form.outputFormat.map((format) => (
                      <Badge key={format} variant="secondary" className="text-xs">
                        {format}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reports & Analytics Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Store Reports & Analytics</h3>
            <p className="text-gray-600 mb-6">
              Comprehensive reporting and analytics for store management compliance.
            </p>
          </div>

          <Alert>
            <BarChart3 className="h-4 w-4" />
            <AlertTitle>Advanced Analytics Available</AlertTitle>
            <AlertDescription>
              Access detailed store performance metrics, compliance reports, and predictive analytics 
              to optimize your store management operations according to TPS guidelines.
            </AlertDescription>
          </Alert>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Store Performance Metrics</CardTitle>
                <CardDescription>Key performance indicators for store management</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">Stock Accuracy Rate</span>
                    <span className="font-medium">98.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Form Compliance Rate</span>
                    <span className="font-medium">100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Average Processing Time</span>
                    <span className="font-medium">2.3 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Compliance Status</CardTitle>
                <CardDescription>TPS and KEW.PS compliance monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Annual Verification</span>
                    <Badge className="bg-green-100 text-green-800">Complete</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Form Documentation</span>
                    <Badge className="bg-green-100 text-green-800">Current</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Audit Trail</span>
                    <Badge className="bg-green-100 text-green-800">Complete</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}