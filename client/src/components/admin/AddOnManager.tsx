import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Download,
  Upload,
  Settings,
  Star,
  Shield,
  Zap,
  Puzzle,
  Package,
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Clock,
  Trash2,
  RefreshCw,
  Search
} from "lucide-react";

interface AddOn {
  id: string;
  name: string;
  description: string;
  version: string;
  author: string;
  category: string;
  status: "installed" | "available" | "updating" | "disabled";
  rating: number;
  downloads: number;
  size: string;
  lastUpdated: string;
  permissions: string[];
  features: string[];
  screenshots?: string[];
  price: number;
  compatibility: string[];
}

interface AddOnCategory {
  id: string;
  name: string;
  icon: any;
  count: number;
}

const mockAddOns: AddOn[] = [
  {
    id: "qr-generator",
    name: "QR Code Generator Plus",
    description: "Advanced QR code generation with custom branding and analytics tracking for assets",
    version: "2.1.0",
    author: "Info-T Dev Team",
    category: "utilities",
    status: "installed",
    rating: 4.8,
    downloads: 1250,
    size: "2.3 MB",
    lastUpdated: "2025-01-06",
    permissions: ["read_assets", "generate_codes"],
    features: ["Custom logos", "Analytics tracking", "Bulk generation", "Export options"],
    price: 0,
    compatibility: ["KEW.PA", "KEW.PS", "Info-T"]
  },
  {
    id: "mobile-scanner",
    name: "Mobile Asset Scanner",
    description: "Mobile app companion for scanning asset QR codes and updating locations in real-time",
    version: "1.5.2",
    author: "MobileAsset Corp",
    category: "mobile",
    status: "available",
    rating: 4.5,
    downloads: 850,
    size: "15.7 MB",
    lastUpdated: "2025-01-04",
    permissions: ["camera_access", "location_services", "asset_updates"],
    features: ["Offline scanning", "GPS tracking", "Photo capture", "Bulk updates"],
    price: 99,
    compatibility: ["KEW.PA", "Info-T"]
  },
  {
    id: "compliance-checker",
    name: "Government Compliance Validator",
    description: "Automated compliance checking for Malaysian government asset management standards",
    version: "3.0.1",
    author: "GovTech Solutions",
    category: "compliance",
    status: "installed",
    rating: 4.9,
    downloads: 2100,
    size: "5.1 MB",
    lastUpdated: "2025-01-07",
    permissions: ["read_forms", "audit_access", "report_generation"],
    features: ["KEW.PA validation", "KEW.PS compliance", "Audit trails", "Automated reports"],
    price: 199,
    compatibility: ["KEW.PA", "KEW.PS"]
  },
  {
    id: "analytics-pro",
    name: "Advanced Analytics Dashboard",
    description: "Professional analytics with predictive insights and custom visualization tools",
    version: "4.2.0",
    author: "DataViz Pro",
    category: "analytics",
    status: "available",
    rating: 4.7,
    downloads: 1680,
    size: "8.9 MB",
    lastUpdated: "2025-01-05",
    permissions: ["data_analysis", "export_reports", "custom_charts"],
    features: ["Predictive modeling", "Custom charts", "Data export", "Real-time updates"],
    price: 299,
    compatibility: ["KEW.PA", "KEW.PS", "Info-T"]
  },
  {
    id: "notification-center",
    name: "Smart Notification Hub",
    description: "Intelligent notification system with SMS, email, and push notifications",
    version: "1.8.3",
    author: "NotifyTech",
    category: "communication",
    status: "updating",
    rating: 4.4,
    downloads: 920,
    size: "3.6 MB",
    lastUpdated: "2025-01-03",
    permissions: ["send_notifications", "user_contacts", "scheduling"],
    features: ["Multi-channel alerts", "Smart scheduling", "Template library", "A/B testing"],
    price: 149,
    compatibility: ["Info-T"]
  },
  {
    id: "backup-manager",
    name: "Cloud Backup Manager",
    description: "Automated backup and restore system with cloud storage integration",
    version: "2.3.1",
    author: "CloudSafe Inc",
    category: "utilities",
    status: "disabled",
    rating: 4.6,
    downloads: 1340,
    size: "12.4 MB",
    lastUpdated: "2025-01-02",
    permissions: ["database_backup", "cloud_storage", "file_encryption"],
    features: ["Incremental backups", "Cloud sync", "Encryption", "Restore points"],
    price: 79,
    compatibility: ["KEW.PA", "KEW.PS", "Info-T"]
  }
];

const categories: AddOnCategory[] = [
  { id: "all", name: "All Add-ons", icon: Package, count: mockAddOns.length },
  { id: "utilities", name: "Utilities", icon: Zap, count: 2 },
  { id: "mobile", name: "Mobile Apps", icon: Puzzle, count: 1 },
  { id: "compliance", name: "Compliance", icon: Shield, count: 1 },
  { id: "analytics", name: "Analytics", icon: Star, count: 1 },
  { id: "communication", name: "Communication", icon: ExternalLink, count: 1 }
];

export function AddOnManager() {
  const [addOns, setAddOns] = useState<AddOn[]>(mockAddOns);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isInstallDialogOpen, setIsInstallDialogOpen] = useState(false);
  const [selectedAddOn, setSelectedAddOn] = useState<AddOn | null>(null);

  const filteredAddOns = addOns.filter(addon => {
    const matchesCategory = selectedCategory === "all" || addon.category === selectedCategory;
    const matchesSearch = addon.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         addon.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleInstall = (addonId: string) => {
    setAddOns(addOns.map(addon => 
      addon.id === addonId 
        ? { ...addon, status: "installed" as const }
        : addon
    ));
  };

  const handleUninstall = (addonId: string) => {
    setAddOns(addOns.map(addon => 
      addon.id === addonId 
        ? { ...addon, status: "available" as const }
        : addon
    ));
  };

  const handleToggle = (addonId: string) => {
    setAddOns(addOns.map(addon => 
      addon.id === addonId 
        ? { 
            ...addon, 
            status: addon.status === "disabled" ? "installed" : "disabled" as const 
          }
        : addon
    ));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "installed": return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "updating": return <RefreshCw className="h-4 w-4 text-blue-600 animate-spin" />;
      case "disabled": return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default: return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "installed": return "bg-green-100 text-green-800";
      case "updating": return "bg-blue-100 text-blue-800";
      case "disabled": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Add-on Manager</h2>
          <p className="text-gray-600">Extend system capabilities with custom add-ons and features</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Upload Add-on
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Create Add-on
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search add-ons..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className="whitespace-nowrap"
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {category.name}
                    <Badge variant="secondary" className="ml-2">
                      {category.count}
                    </Badge>
                  </Button>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add-ons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAddOns.map((addon) => (
          <Card key={addon.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {addon.name}
                    {getStatusIcon(addon.status)}
                  </CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge className={getStatusColor(addon.status)}>
                      {addon.status}
                    </Badge>
                    <span className="text-sm text-gray-500">v{addon.version}</span>
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 mr-1 fill-current" />
                    {addon.rating}
                  </div>
                  <div className="text-gray-500">{addon.downloads} downloads</div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 line-clamp-2">{addon.description}</p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Author:</span>
                  <span>{addon.author}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Size:</span>
                  <span>{addon.size}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Updated:</span>
                  <span>{addon.lastUpdated}</span>
                </div>
                {addon.price > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Price:</span>
                    <span className="font-semibold">RM{addon.price}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-1">
                {addon.compatibility.map((framework) => (
                  <Badge key={framework} variant="outline" className="text-xs">
                    {framework}
                  </Badge>
                ))}
              </div>

              {addon.status === "updating" && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Updating...</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
              )}

              <div className="flex gap-2 mt-4">
                {addon.status === "available" && (
                  <Button 
                    className="flex-1" 
                    onClick={() => handleInstall(addon.id)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Install
                  </Button>
                )}
                
                {addon.status === "installed" && (
                  <>
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleToggle(addon.id)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Configure
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => handleUninstall(addon.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </>
                )}

                {addon.status === "disabled" && (
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => handleToggle(addon.id)}
                  >
                    Enable
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAddOns.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No add-ons found</h3>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedCategory !== "all" 
                ? "Try adjusting your search or filter criteria" 
                : "Start by installing some add-ons to extend your system capabilities"
              }
            </p>
            <Button variant="outline">Browse Add-on Store</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default AddOnManager;