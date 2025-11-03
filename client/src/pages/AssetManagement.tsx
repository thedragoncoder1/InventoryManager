import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
  FileText, 
  QrCode, 
  Truck, 
  Settings, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Calendar,
  MapPin,
  User,
  DollarSign,
  Tag
} from "lucide-react";

interface Asset {
  id: number;
  assetTag: string;
  name: string;
  description: string;
  category: string;
  value: number;
  acquisitionDate: string;
  condition: string;
  location: string;
  assignedTo: string;
  status: "active" | "maintenance" | "disposed" | "missing";
  lastInspection: string;
  nextMaintenance: string;
}

interface AssetFormData {
  assetTag: string;
  name: string;
  description: string;
  category: string;
  value: number;
  acquisitionDate: string;
  condition: string;
  location: string;
  assignedTo: string;
  supplier: string;
  warrantyExpiry: string;
}

export default function AssetManagement() {
  const [activeTab, setActiveTab] = useState("list");
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [formData, setFormData] = useState<AssetFormData>({
    assetTag: "",
    name: "",
    description: "",
    category: "",
    value: 0,
    acquisitionDate: "",
    condition: "excellent",
    location: "",
    assignedTo: "",
    supplier: "",
    warrantyExpiry: ""
  });
  
  const queryClient = useQueryClient();

  // Fetch assets
  const { data: assets, isLoading } = useQuery({
    queryKey: ["/api/assets"],
    queryFn: () => apiRequest("/api/assets")
  });

  // Create asset mutation
  const createAssetMutation = useMutation({
    mutationFn: (data: AssetFormData) => apiRequest("/api/assets", {
      method: "POST",
      body: JSON.stringify(data)
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assets"] });
      setActiveTab("list");
      resetForm();
    }
  });

  // Update asset mutation
  const updateAssetMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<AssetFormData> }) => 
      apiRequest(`/api/assets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data)
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assets"] });
      setSelectedAsset(null);
      setActiveTab("list");
    }
  });

  // Delete asset mutation
  const deleteAssetMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/assets/${id}`, {
      method: "DELETE"
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/assets"] });
    }
  });

  const resetForm = () => {
    setFormData({
      assetTag: "",
      name: "",
      description: "",
      category: "",
      value: 0,
      acquisitionDate: "",
      condition: "excellent",
      location: "",
      assignedTo: "",
      supplier: "",
      warrantyExpiry: ""
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedAsset) {
      updateAssetMutation.mutate({ id: selectedAsset.id, data: formData });
    } else {
      createAssetMutation.mutate(formData);
    }
  };

  const handleEdit = (asset: Asset) => {
    setSelectedAsset(asset);
    setFormData({
      assetTag: asset.assetTag,
      name: asset.name,
      description: asset.description,
      category: asset.category,
      value: asset.value,
      acquisitionDate: asset.acquisitionDate,
      condition: asset.condition,
      location: asset.location,
      assignedTo: asset.assignedTo,
      supplier: "",
      warrantyExpiry: ""
    });
    setActiveTab("form");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-green-600 bg-green-50 border-green-200";
      case "maintenance": return "text-amber-600 bg-amber-50 border-amber-200";
      case "disposed": return "text-gray-600 bg-gray-50 border-gray-200";
      case "missing": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const assetColumns = [
    {
      accessorKey: "assetTag",
      header: "Asset Tag",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <QrCode className="h-4 w-4 text-gray-400" />
          <span className="font-mono text-sm">{row.getValue("assetTag")}</span>
        </div>
      )
    },
    {
      accessorKey: "name",
      header: "Asset Name",
      cell: ({ row }: any) => (
        <div>
          <div className="font-medium">{row.getValue("name")}</div>
          <div className="text-sm text-gray-500">{row.original.category}</div>
        </div>
      )
    },
    {
      accessorKey: "value",
      header: "Value",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1">
          <DollarSign className="h-3 w-3" />
          <span>RM {row.getValue("value")?.toLocaleString()}</span>
        </div>
      )
    },
    {
      accessorKey: "location",
      header: "Location",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1">
          <MapPin className="h-3 w-3" />
          <span>{row.getValue("location")}</span>
        </div>
      )
    },
    {
      accessorKey: "assignedTo",
      header: "Assigned To",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-1">
          <User className="h-3 w-3" />
          <span>{row.getValue("assignedTo")}</span>
        </div>
      )
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: any) => (
        <Badge className={getStatusColor(row.getValue("status"))} size="sm">
          {row.getValue("status")}
        </Badge>
      )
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
            onClick={() => deleteAssetMutation.mutate(row.original.id)}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Asset Management (KEW.PA)"
        subtitle="Fixed asset lifecycle management and compliance tracking"
        badges={[
          { text: "KEW.PA Framework", variant: "default" },
          { text: `${assets?.length || 0} Assets`, variant: "secondary" },
          { text: "Government Compliant", variant: "success" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="list">Asset List</TabsTrigger>
          <TabsTrigger value="form">Add/Edit Asset</TabsTrigger>
          <TabsTrigger value="inspection">Inspection</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="movement">Movement</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Asset List */}
        <TabsContent value="list" className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search assets..." className="pl-10 w-64" />
              </div>
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="furniture">Furniture</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="vehicle">Vehicle</SelectItem>
                  <SelectItem value="building">Building</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <ModernButton onClick={() => setActiveTab("form")}>
              <Plus className="h-4 w-4 mr-2" />
              Add Asset
            </ModernButton>
          </div>

          <ModernCard>
            <CardContent>
              <DataTable
                columns={assetColumns}
                data={assets || []}
                isLoading={isLoading}
              />
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Asset Form */}
        <TabsContent value="form" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                {selectedAsset ? "Edit Asset" : "Register New Asset"}
              </CardTitle>
              <CardDescription>
                {selectedAsset ? "Update asset information" : "Add new asset following KEW.PA guidelines"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="assetTag">Asset Tag *</Label>
                    <Input
                      id="assetTag"
                      value={formData.assetTag}
                      onChange={(e) => setFormData({ ...formData, assetTag: e.target.value })}
                      placeholder="A-001-2025"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="name">Asset Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Laptop Dell Inspiron"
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
                        <SelectItem value="furniture">Furniture</SelectItem>
                        <SelectItem value="equipment">Equipment</SelectItem>
                        <SelectItem value="vehicle">Vehicle</SelectItem>
                        <SelectItem value="building">Building</SelectItem>
                        <SelectItem value="land">Land</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="value">Asset Value (RM) *</Label>
                    <Input
                      id="value"
                      type="number"
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                      placeholder="2500.00"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="acquisitionDate">Acquisition Date *</Label>
                    <Input
                      id="acquisitionDate"
                      type="date"
                      value={formData.acquisitionDate}
                      onChange={(e) => setFormData({ ...formData, acquisitionDate: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="condition">Condition</Label>
                    <Select 
                      value={formData.condition} 
                      onValueChange={(value) => setFormData({ ...formData, condition: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Building A, Room 101"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="assignedTo">Assigned To</Label>
                    <Input
                      id="assignedTo"
                      value={formData.assignedTo}
                      onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                      placeholder="Ahmad Ali"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input
                      id="supplier"
                      value={formData.supplier}
                      onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                      placeholder="Tech Solutions Sdn Bhd"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="warrantyExpiry">Warranty Expiry</Label>
                    <Input
                      id="warrantyExpiry"
                      type="date"
                      value={formData.warrantyExpiry}
                      onChange={(e) => setFormData({ ...formData, warrantyExpiry: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Detailed description of the asset..."
                    rows={3}
                  />
                </div>

                <div className="flex gap-4">
                  <ModernButton 
                    type="submit" 
                    disabled={createAssetMutation.isPending || updateAssetMutation.isPending}
                  >
                    {selectedAsset ? "Update Asset" : "Register Asset"}
                  </ModernButton>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setActiveTab("list");
                      setSelectedAsset(null);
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

        {/* Asset Inspection */}
        <TabsContent value="inspection" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Asset Inspection (KEW.PA-11, 12, 13)
              </CardTitle>
              <CardDescription>Conduct regular asset inspections for compliance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900">Inspection Schedule</h4>
                  <p className="text-sm text-blue-700 mt-2">
                    Regular inspections ensure asset compliance and condition monitoring according to KEW.PA guidelines.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4 text-amber-600" />
                      Pending Inspections
                    </h4>
                    <p className="text-2xl font-bold text-amber-600 mt-2">23</p>
                    <p className="text-sm text-gray-500">Due this month</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      Completed
                    </h4>
                    <p className="text-2xl font-bold text-green-600 mt-2">187</p>
                    <p className="text-sm text-gray-500">This quarter</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      Overdue
                    </h4>
                    <p className="text-2xl font-bold text-red-600 mt-2">5</p>
                    <p className="text-sm text-gray-500">Need attention</p>
                  </div>
                </div>

                <ModernButton>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Inspection
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Asset Maintenance */}
        <TabsContent value="maintenance" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Asset Maintenance (KEW.PA-14, 15, 16)
              </CardTitle>
              <CardDescription>Preventive and corrective maintenance scheduling</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-900">Maintenance Program</h4>
                  <p className="text-sm text-green-700 mt-2">
                    Systematic maintenance ensures asset longevity and compliance with KEW.PA maintenance requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Scheduled Maintenance</h4>
                    <p className="text-2xl font-bold text-blue-600 mt-2">12</p>
                    <p className="text-sm text-gray-500">Next 30 days</p>
                  </div>
                  
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">Emergency Repairs</h4>
                    <p className="text-2xl font-bold text-red-600 mt-2">3</p>
                    <p className="text-sm text-gray-500">Immediate attention</p>
                  </div>
                </div>

                <ModernButton>
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Maintenance
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Asset Movement */}
        <TabsContent value="movement" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Asset Movement (KEW.PA-9, 17, 18)
              </CardTitle>
              <CardDescription>Track asset transfers and location changes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <h4 className="font-medium text-amber-900">Movement Tracking</h4>
                  <p className="text-sm text-amber-700 mt-2">
                    All asset movements must be properly documented according to KEW.PA transfer procedures.
                  </p>
                </div>

                <ModernButton>
                  <Truck className="h-4 w-4 mr-2" />
                  Record Movement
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
                Asset Reports
              </CardTitle>
              <CardDescription>Generate compliance and management reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Asset Register", description: "Complete asset listing", icon: <FileText className="h-5 w-5" /> },
                  { title: "Depreciation Report", description: "Asset value analysis", icon: <DollarSign className="h-5 w-5" /> },
                  { title: "Inspection Report", description: "Inspection status summary", icon: <Eye className="h-5 w-5" /> },
                  { title: "Maintenance Report", description: "Maintenance history", icon: <Settings className="h-5 w-5" /> },
                  { title: "Movement Report", description: "Asset transfer history", icon: <Truck className="h-5 w-5" /> },
                  { title: "Compliance Report", description: "KEW.PA compliance status", icon: <CheckCircle className="h-5 w-5" /> }
                ].map((report, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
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