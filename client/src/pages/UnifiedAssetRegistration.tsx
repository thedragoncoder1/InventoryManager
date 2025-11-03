import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { useAsset } from "@/contexts/AssetContext";
import { useToast } from "@/hooks/use-toast";
import {
  PlusCircle,
  Clipboard,
  FileText,
  QrCode,
  Upload,
  CheckCircle,
  Clock,
  AlertTriangle,
  Building2,
  Package,
  Truck,
  Calendar,
  DollarSign,
  MapPin,
  User
} from "lucide-react";

type RegistrationFramework = 'basic' | 'kewpa' | 'kewps';

export default function UnifiedAssetRegistration() {
  const [framework, setFramework] = useState<RegistrationFramework>('basic');
  const [activeTab, setActiveTab] = useState("registration");
  const { toast } = useToast();
  const { setIsAssetFormOpen, setCurrentAsset } = useAsset();

  // Load recent assets/inventory based on framework
  const { data: assets, isLoading: loadingAssets } = useQuery({
    queryKey: ['/api/assets'],
    queryFn: async () => {
      const response = await fetch('/api/assets');
      if (!response.ok) throw new Error('Failed to fetch assets');
      return response.json();
    },
    enabled: framework === 'basic' || framework === 'kewpa'
  });

  const { data: inventory, isLoading: loadingInventory } = useQuery({
    queryKey: ['/api/inventory'],
    queryFn: async () => {
      const response = await fetch('/api/inventory');
      if (!response.ok) throw new Error('Failed to fetch inventory');
      return response.json();
    },
    enabled: framework === 'kewps'
  });

  const handleAddNew = () => {
    setCurrentAsset(null);
    setIsAssetFormOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const statusLower = status.toLowerCase();
    if (statusLower.includes('active') || statusLower.includes('in use')) {
      return <ModernBadge variant="success">{status}</ModernBadge>;
    } else if (statusLower.includes('storage')) {
      return <ModernBadge variant="info">{status}</ModernBadge>;
    } else if (statusLower.includes('maintenance')) {
      return <ModernBadge variant="warning">{status}</ModernBadge>;
    } else if (statusLower.includes('disposed')) {
      return <ModernBadge variant="error">{status}</ModernBadge>;
    }
    return <ModernBadge variant="default">{status}</ModernBadge>;
  };

  const getFrameworkConfig = () => {
    switch (framework) {
      case 'kewpa':
        return {
          title: "KEW.PA Asset Registration",
          subtitle: "Malaysian Government Fixed Asset Registration Framework",
          data: assets,
          loading: loadingAssets,
          framework: "kewpa" as const,
          badges: [
            { text: "KEW.PA", variant: "kewpa" as const },
            { text: "Fixed Assets", variant: "info" as const }
          ],
          forms: [
            { id: "KEW.PA-1", name: "Asset Receipt", description: "Record asset receipt from supplier" },
            { id: "KEW.PA-2", name: "Asset Label", description: "Asset tagging and labeling" },
            { id: "KEW.PA-3", name: "Asset Register", description: "Asset registration in system" }
          ]
        };
      case 'kewps':
        return {
          title: "KEW.PS Store Registration",
          subtitle: "Malaysian Government Store Item Registration Framework",
          data: inventory,
          loading: loadingInventory,
          framework: "kewps" as const,
          badges: [
            { text: "KEW.PS", variant: "kewps" as const },
            { text: "Store Items", variant: "info" as const }
          ],
          forms: [
            { id: "KEW.PS-1", name: "Store Receipt", description: "Record store item receipt" },
            { id: "KEW.PS-2", name: "Receipt Voucher", description: "Receipt documentation" },
            { id: "KEW.PS-3", name: "Store Register", description: "Item registration in store" }
          ]
        };
      default:
        return {
          title: "Asset Registration",
          subtitle: "Basic asset and inventory registration",
          data: assets,
          loading: loadingAssets,
          framework: "general" as const,
          badges: [
            { text: "Basic Mode", variant: "info" as const }
          ],
          forms: [
            { id: "BASIC-1", name: "Quick Registration", description: "Simple asset registration" },
            { id: "BASIC-2", name: "Batch Import", description: "Import multiple items" }
          ]
        };
    }
  };

  const config = getFrameworkConfig();
  const recentItems = config.data?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      <ModernHeader
        title={config.title}
        subtitle={config.subtitle}
        framework={config.framework}
        badges={config.badges}
      >
        <Select value={framework} onValueChange={(value: RegistrationFramework) => setFramework(value)}>
          <SelectTrigger className="w-48 bg-white/20 border-white/30 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="basic">Basic Registration</SelectItem>
            <SelectItem value="kewpa">KEW.PA Framework</SelectItem>
            <SelectItem value="kewps">KEW.PS Framework</SelectItem>
          </SelectContent>
        </Select>
      </ModernHeader>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="registration">Registration</TabsTrigger>
          <TabsTrigger value="recent">Recent Items</TabsTrigger>
          <TabsTrigger value="forms">Forms</TabsTrigger>
          <TabsTrigger value="guide">Guide</TabsTrigger>
        </TabsList>

        <TabsContent value="registration" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <ModernCard variant={config.framework} interactive onClick={handleAddNew}>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <PlusCircle className="h-8 w-8" />
                  <div>
                    <CardTitle>Quick Registration</CardTitle>
                    <CardDescription>Add new {framework === 'kewps' ? 'store item' : 'asset'}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Start the registration process for a new {framework === 'kewps' ? 'store item' : 'asset'} 
                  using the {config.title.split(' ')[0]} framework.
                </p>
              </CardContent>
            </ModernCard>

            <ModernCard variant={config.framework}>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <Upload className="h-8 w-8" />
                  <div>
                    <CardTitle>Batch Import</CardTitle>
                    <CardDescription>Import multiple items</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Upload a CSV or Excel file to register multiple items at once.
                </p>
                <ModernButton variant={config.framework} size="sm">
                  Choose File
                </ModernButton>
              </CardContent>
            </ModernCard>

            <ModernCard variant={config.framework}>
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <QrCode className="h-8 w-8" />
                  <div>
                    <CardTitle>QR Registration</CardTitle>
                    <CardDescription>Scan existing items</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Use QR codes to quickly register pre-tagged items.
                </p>
                <ModernButton variant={config.framework} size="sm">
                  Start Scanner
                </ModernButton>
              </CardContent>
            </ModernCard>
          </div>

          <ModernCard variant={config.framework}>
            <CardHeader>
              <CardTitle>Registration Requirements</CardTitle>
              <CardDescription>Essential information needed for {config.title.toLowerCase()}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-medium">Required Fields</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-600" />
                      Item name and description
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-600" />
                      {framework === 'kewps' ? 'SKU and category' : 'Asset tag and category'}
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-600" />
                      Purchase information
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-green-600" />
                      Location assignment
                    </li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Optional Information</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-amber-600" />
                      Warranty information
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-amber-600" />
                      Supplier details
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-amber-600" />
                      Additional documentation
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-amber-600" />
                      Custom fields
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        <TabsContent value="recent" className="space-y-6">
          <ModernCard variant={config.framework}>
            <CardHeader>
              <CardTitle>Recently Added {framework === 'kewps' ? 'Store Items' : 'Assets'}</CardTitle>
              <CardDescription>Latest {framework === 'kewps' ? 'inventory' : 'asset'} registrations</CardDescription>
            </CardHeader>
            <CardContent>
              {config.loading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
                  <p className="text-sm text-gray-600 mt-2">Loading recent items...</p>
                </div>
              ) : recentItems.length > 0 ? (
                <div className="space-y-4">
                  {recentItems.map((item: any, index: number) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              config.framework === 'kewpa' ? 'bg-blue-100 text-blue-600' :
                              config.framework === 'kewps' ? 'bg-green-100 text-green-600' :
                              'bg-gray-100 text-gray-600'
                            }`}>
                              {framework === 'kewps' ? <Package className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                            </div>
                            <div>
                              <h4 className="font-medium">{item.name}</h4>
                              <p className="text-sm text-gray-600">
                                {framework === 'kewps' ? `SKU: ${item.sku}` : `Tag: ${item.assetTag}`} | 
                                Category: {item.category}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {getStatusBadge(item.status || 'Active')}
                          <div className="text-right">
                            <p className="text-sm font-medium">
                              {framework === 'kewps' ? `${item.quantity} units` : `RM ${parseFloat(item.cost || 0).toLocaleString()}`}
                            </p>
                            <p className="text-xs text-gray-600">
                              {new Date(item.createdAt || Date.now()).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No recent {framework === 'kewps' ? 'store items' : 'assets'} found</p>
                  <p className="text-sm text-gray-500">Start by registering your first item</p>
                </div>
              )}
            </CardContent>
          </ModernCard>
        </TabsContent>

        <TabsContent value="forms" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {config.forms.map((form, index) => (
              <ModernCard key={index} variant={config.framework} interactive>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{form.id}</CardTitle>
                    <ModernBadge variant={config.framework}>{config.framework.toUpperCase()}</ModernBadge>
                  </div>
                  <CardDescription>{form.name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{form.description}</p>
                  <div className="flex gap-2">
                    <ModernButton variant={config.framework} size="sm">
                      Generate Form
                    </ModernButton>
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guide" className="space-y-6">
          <ModernCard variant={config.framework}>
            <CardHeader>
              <CardTitle>Registration Process Guide</CardTitle>
              <CardDescription>Step-by-step guide for {config.title.toLowerCase()}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium">Prepare Information</h4>
                    <p className="text-sm text-gray-600">
                      Gather all required information including {framework === 'kewps' ? 'SKU, quantities,' : 'asset tags,'} 
                      purchase details, and location assignments.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium">Select Registration Method</h4>
                    <p className="text-sm text-gray-600">
                      Choose between quick registration, batch import, or QR scanning based on your needs.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-medium">Complete Registration</h4>
                    <p className="text-sm text-gray-600">
                      Fill in all required fields and submit for {framework !== 'basic' ? 'compliance processing' : 'review'}.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm">
                    4
                  </div>
                  <div>
                    <h4 className="font-medium">Verification & Approval</h4>
                    <p className="text-sm text-gray-600">
                      {framework !== 'basic' 
                        ? 'Items undergo compliance verification according to government standards.'
                        : 'Items are reviewed and approved by authorized personnel.'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {framework !== 'basic' && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-amber-800">Compliance Requirements</h4>
                      <p className="text-sm text-amber-700">
                        {framework === 'kewpa' 
                          ? 'All asset registrations must comply with KEW.PA framework requirements and government asset management policies.'
                          : 'All store items must comply with KEW.PS framework requirements and government inventory management policies.'
                        }
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}