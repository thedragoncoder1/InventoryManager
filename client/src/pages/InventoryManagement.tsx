import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/tables/DataTable";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { ModernButton } from "@/components/shared/ModernButton";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Package, 
  Plus, 
  Search, 
  Edit, 
  Eye, 
  Trash2, 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp,
  CheckCircle,
  Clock,
  BarChart3,
  Truck,
  Building2,
  FileText,
  DollarSign,
  Hash
} from "lucide-react";

interface InventoryItem {
  id: number;
  sku: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  currentStock: number;
  reorderLevel: number;
  maxStock: number;
  unitPrice: number;
  totalValue: number;
  supplier: string;
  location: string;
  status: "in_stock" | "low_stock" | "out_of_stock" | "discontinued";
  lastUpdated: string;
}

interface InventoryFormData {
  sku: string;
  name: string;
  description: string;
  category: string;
  unit: string;
  currentStock: number;
  reorderLevel: number;
  maxStock: number;
  unitPrice: number;
  supplier: string;
  location: string;
}

export default function InventoryManagement() {
  const [activeTab, setActiveTab] = useState("list");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [formData, setFormData] = useState<InventoryFormData>({
    sku: "",
    name: "",
    description: "",
    category: "",
    unit: "pcs",
    currentStock: 0,
    reorderLevel: 10,
    maxStock: 100,
    unitPrice: 0,
    supplier: "",
    location: ""
  });
  
  const queryClient = useQueryClient();

  // Fetch inventory items
  const { data: inventory, isLoading } = useQuery({
    queryKey: ["/api/inventory"],
    queryFn: () => apiRequest("/api/inventory")
  });

  // Create inventory mutation
  const createInventoryMutation = useMutation({
    mutationFn: (data: InventoryFormData) => apiRequest("/api/inventory", {
      method: "POST",
      body: JSON.stringify(data)
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
      setActiveTab("list");
      resetForm();
    }
  });

  // Update inventory mutation
  const updateInventoryMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<InventoryFormData> }) => 
      apiRequest(`/api/inventory/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
      setSelectedItem(null);
      setActiveTab("list");
    }
  });

  // Delete inventory mutation
  const deleteInventoryMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/inventory/${id}`, {
      method: "DELETE"
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inventory"] });
    }
  });

  const resetForm = () => {
    setFormData({
      sku: "",
      name: "",
      description: "",
      category: "",
      unit: "pcs",
      currentStock: 0,
      reorderLevel: 10,
      maxStock: 100,
      unitPrice: 0,
      supplier: "",
      location: ""
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItem) {
      updateInventoryMutation.mutate({ id: selectedItem.id, data: formData });
    } else {
      createInventoryMutation.mutate(formData);
    }
  };

  const handleEdit = (item: InventoryItem) => {
    setSelectedItem(item);
    setFormData({
      sku: item.sku,
      name: item.name,
      description: item.description,
      category: item.category,
      unit: item.unit,
      currentStock: item.currentStock,
      reorderLevel: item.reorderLevel,
      maxStock: item.maxStock,
      unitPrice: item.unitPrice,
      supplier: item.supplier,
      location: item.location
    });
    setActiveTab("form");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in_stock": return "text-green-600 bg-green-50 border-green-200";
      case "low_stock": return "text-amber-600 bg-amber-50 border-amber-200";
      case "out_of_stock": return "text-red-600 bg-red-50 border-red-200";
      case "discontinued": return "text-gray-600 bg-gray-50 border-gray-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStockStatus = (currentStock: number, reorderLevel: number) => {
    if (currentStock === 0) return "out_of_stock";
    if (currentStock <= reorderLevel) return "low_stock";
    return "in_stock";
  };

  const inventoryColumns = [
    {
      accessorKey: "sku",
      header: "SKU",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <Hash className="h-4 w-4 text-gray-400" />
          <span className="font-mono text-sm">{row.getValue("sku")}</span>
        </div>
      )
    },
    {
      accessorKey: "name",
      header: "Item Name",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium">{row.getValue("name")}</div>
          <div className="text-sm text-gray-500">{row.original.category}</div>
        </div>
      )
    },
    {
      accessorKey: "currentStock",
      header: "Stock",
      cell: ({ row }: any) => {
        const currentStock = row.getValue("currentStock") as number;
        const reorderLevel = row.original.reorderLevel;
        const status = getStockStatus(currentStock, reorderLevel);
        
        return (
          <div className="flex items-center gap-2">
            <span className={`font-medium ${
              status === 'out_of_stock' ? 'text-red-600' :
              status === 'low_stock' ? 'text-amber-600' : 'text-green-600'
            }`}>
              {currentStock}
            </span>
            <span className="text-gray-500 text-sm">{row.original.unit}</span>
            {status === 'low_stock' && <AlertTriangle className="h-4 w-4 text-amber-500" />}
            {status === 'out_of_stock' && <AlertTriangle className="h-4 w-4 text-red-500" />}
          </div>
        );
      }
    },
    {
      accessorKey: "unitPrice",
      header: "Unit Price",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1">
          <DollarSign className="h-3 w-3" />
          <span>RM {row.getValue("unitPrice")?.toFixed(2)}</span>
        </div>
      )
    },
    {
      accessorKey: "totalValue",
      header: "Total Value",
      cell: ({ row }: any) => {
        const value = row.original.currentStock * row.original.unitPrice;
        return (
          <div className="flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            <span>RM {value.toFixed(2)}</span>
          </div>
        );
      }
    },
    {
      accessorKey: "supplier",
      header: "Supplier",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1">
          <Building2 className="h-3 w-3" />
          <span>{row.getValue("supplier")}</span>
        </div>
      )
    },
    {
      id: "status",
      header: "Status",
      cell: ({ row }: any) => {
        const status = getStockStatus(row.original.currentStock, row.original.reorderLevel);
        return (
          <Badge className={getStatusColor(status)} size="sm">
            {status.replace('_', ' ')}
          </Badge>
        );
      }
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => handleEdit(row.original)}>
            <Edit className="h-3 w-3" />
          </Button>
          <Button variant="outline" size="sm">
            <Eye className="h-3 w-3" />
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => deleteInventoryMutation.mutate(row.original.id)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      )
    }
  ];

  const lowStockItems = inventory?.filter((item: InventoryItem) => 
    getStockStatus(item.currentStock, item.reorderLevel) === 'low_stock'
  ) || [];
  
  const outOfStockItems = inventory?.filter((item: InventoryItem) => 
    getStockStatus(item.currentStock, item.reorderLevel) === 'out_of_stock'
  ) || [];

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Inventory Management (KEW.PS)"
        subtitle="Store inventory and consumable items management"
        badges={[
          { text: "KEW.PS Framework", variant: "secondary" },
          { text: `${inventory?.length || 0} Items`, variant: "secondary" },
          { text: `${lowStockItems.length} Low Stock`, variant: lowStockItems.length > 0 ? "warning" : "success" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="list">Inventory List</TabsTrigger>
          <TabsTrigger value="form">Add/Edit Item</TabsTrigger>
          <TabsTrigger value="receipt">Store Receipt</TabsTrigger>
          <TabsTrigger value="issuance">Stock Issuance</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Inventory List */}
        <TabsContent value="list" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Package className="h-4 w-4 text-green-600" />
                  Total Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{inventory?.length || 0}</div>
                <p className="text-xs text-gray-500">In inventory</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  Low Stock
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">{lowStockItems.length}</div>
                <p className="text-xs text-gray-500">Need reorder</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-red-600" />
                  Out of Stock
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">{outOfStockItems.length}</div>
                <p className="text-xs text-gray-500">Urgent reorder</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-purple-600" />
                  Total Value
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">
                  RM {inventory?.reduce((total: number, item: InventoryItem) => 
                    total + (item.currentStock * item.unitPrice), 0)?.toFixed(2) || '0.00'}
                </div>
                <p className="text-xs text-gray-500">Current inventory</p>
              </CardContent>
            </ModernCard>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search inventory..." className="pl-10 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="office">Office Supplies</SelectItem>
                  <SelectItem value="cleaning">Cleaning</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="stationery">Stationery</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <ModernButton onClick={() => setActiveTab("form")} variant="secondary">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </ModernButton>
          </div>

          <ModernCard>
            <CardContent>
              <DataTable
                columns={inventoryColumns}
                data={inventory || []}
                isLoading={isLoading}
              />
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Inventory Form */}
        <TabsContent value="form" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                {selectedItem ? "Edit Inventory Item" : "Add New Inventory Item"}
              </CardTitle>
              <CardDescription>
                {selectedItem ? "Update inventory item information" : "Add new store item following KEW.PS guidelines"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="sku">SKU *</Label>
                    <Input
                      id="sku"
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      placeholder="ST-001-2025"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Item Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="A4 Paper White"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select 
                      value={formData.category} 
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="office">Office Supplies</SelectItem>
                        <SelectItem value="cleaning">Cleaning</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="stationery">Stationery</SelectItem>
                        <SelectItem value="consumables">Consumables</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit *</Label>
                    <Select 
                      value={formData.unit} 
                      onValueChange={(value) => setFormData({ ...formData, unit: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pcs">Pieces</SelectItem>
                        <SelectItem value="box">Box</SelectItem>
                        <SelectItem value="pack">Pack</SelectItem>
                        <SelectItem value="bottle">Bottle</SelectItem>
                        <SelectItem value="roll">Roll</SelectItem>
                        <SelectItem value="kg">Kilogram</SelectItem>
                        <SelectItem value="liter">Liter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentStock">Current Stock *</Label>
                    <Input
                      id="currentStock"
                      type="number"
                      value={formData.currentStock}
                      onChange={(e) => setFormData({ ...formData, currentStock: parseInt(e.target.value) || 0 })}
                      placeholder="50"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reorderLevel">Reorder Level *</Label>
                    <Input
                      id="reorderLevel"
                      type="number"
                      value={formData.reorderLevel}
                      onChange={(e) => setFormData({ ...formData, reorderLevel: parseInt(e.target.value) || 0 })}
                      placeholder="10"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxStock">Maximum Stock</Label>
                    <Input
                      id="maxStock"
                      type="number"
                      value={formData.maxStock}
                      onChange={(e) => setFormData({ ...formData, maxStock: parseInt(e.target.value) || 0 })}
                      placeholder="100"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="unitPrice">Unit Price (RM) *</Label>
                    <Input
                      id="unitPrice"
                      type="number"
                      step="0.01"
                      value={formData.unitPrice}
                      onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
                      placeholder="5.50"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input
                      id="supplier"
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                      placeholder="Office Mart Sdn Bhd"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Storage Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Store Room A, Shelf 1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detailed description of the inventory item..."
                    rows={3}
                  />
                </div>

                <div className="flex gap-4">
                  <ModernButton 
                    type="submit" 
                    disabled={createInventoryMutation.isPending || updateInventoryMutation.isPending}
                    variant="secondary"
                  >
                    {selectedItem ? "Update Item" : "Add Item"}
                  </ModernButton>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setActiveTab("list");
                      setSelectedItem(null);
                      resetForm();
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Store Receipt */}
        <TabsContent value="receipt" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Store Receipt (KEW.PS-1, 2)
              </CardTitle>
              <CardDescription>Process incoming store items and deliveries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-900">Store Receipt Process</h4>
                  <p className="text-sm text-green-700 mt-2">
                    All incoming store items must be properly received and documented according to KEW.PS procedures.
                  </p>
                </div>

                <ModernButton variant="secondary">
                  <Truck className="h-4 w-4 mr-2" />
                  Process Receipt
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Stock Issuance */}
        <TabsContent value="issuance" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Stock Issuance (KEW.PS-7, 8, 9)
              </CardTitle>
              <CardDescription>Issue stock items to departments and users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900">Stock Issuance Process</h4>
                  <p className="text-sm text-blue-700 mt-2">
                    Issue store items to authorized personnel following KEW.PS distribution procedures.
                  </p>
                </div>

                <ModernButton variant="secondary">
                  <Package className="h-4 w-4 mr-2" />
                  Issue Stock
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Store Verification */}
        <TabsContent value="verification" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Store Verification (KEW.PS-10, 11, 12, 13)
              </CardTitle>
              <CardDescription>Conduct regular store verification and audit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <h4 className="font-medium text-amber-900">Store Verification</h4>
                  <p className="text-sm text-amber-700 mt-2">
                    Regular verification ensures inventory accuracy and compliance with KEW.PS audit requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Last Verification</h4>
                    <p className="text-2xl font-bold text-blue-600 mt-2">15 days ago</p>
                    <p className="text-sm text-gray-500">Full store count</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Variance Found</h4>
                    <p className="text-2xl font-bold text-amber-600 mt-2">3 items</p>
                    <p className="text-sm text-gray-500">Need investigation</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Next Verification</h4>
                    <p className="text-2xl font-bold text-green-600 mt-2">15 days</p>
                    <p className="text-sm text-gray-500">Scheduled</p>
                  </div>
                </div>

                <ModernButton variant="secondary">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Start Verification
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Reports */}
        <TabsContent value="reports" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Inventory Reports
              </CardTitle>
              <CardDescription>Generate store and inventory reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Stock Register", description: "Complete inventory listing", icon: <FileText className="h-5 w-5" /> },
                  { title: "Low Stock Report", description: "Items below reorder level", icon: <AlertTriangle className="h-5 w-5" /> },
                  { title: "Valuation Report", description: "Inventory value analysis", icon: <DollarSign className="h-5 w-5" /> },
                  { title: "Receipt Report", description: "Store receipt summary", icon: <Truck className="h-5 w-5" /> },
                  { title: "Issuance Report", description: "Stock distribution report", icon: <Package className="h-5 w-5" /> },
                  { title: "Verification Report", description: "Store audit findings", icon: <CheckCircle className="h-5 w-5" /> }
                ].map((report, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-green-100 rounded-lg text-green-600">
                        {report.icon}
                      </div>
                    </div>
                    <h4 className="font-medium text-sm">{report.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{report.description}</p>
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