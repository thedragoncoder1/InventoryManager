import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { 
  Zap, 
  Plus, 
  Settings, 
  Code, 
  Puzzle, 
  Rocket,
  Shield,
  Database,
  Globe,
  Smartphone,
  Cloud,
  FileCode,
  GitBranch,
  Package,
  Monitor,
  Users,
  Lock,
  Bell,
  BarChart3,
  Search,
  Filter,
  Edit,
  Trash2,
  Play,
  Pause,
  Download,
  Upload
} from "lucide-react";

interface Feature {
  id: string;
  name: string;
  description: string;
  category: string;
  status: 'active' | 'inactive' | 'development' | 'beta';
  version: string;
  dependencies: string[];
  permissions: string[];
  settings: Record<string, any>;
}

export default function ITFeatureManager() {
  const [activeTab, setActiveTab] = useState("features");
  const [features, setFeatures] = useState<Feature[]>([
    {
      id: "advanced-search",
      name: "Advanced Search Engine",
      description: "Enhanced search with filters, facets, and real-time suggestions",
      category: "search",
      status: "active",
      version: "2.1.0",
      dependencies: ["elasticsearch", "redis"],
      permissions: ["search.read", "search.advanced"],
      settings: { enableFacets: true, maxResults: 100 }
    },
    {
      id: "bulk-operations",
      name: "Bulk Operations",
      description: "Perform operations on multiple items simultaneously",
      category: "productivity",
      status: "beta",
      version: "1.0.0-beta.3",
      dependencies: ["background-jobs"],
      permissions: ["bulk.create", "bulk.update", "bulk.delete"],
      settings: { maxBatchSize: 1000, enableProgress: true }
    },
    {
      id: "mobile-app",
      name: "Mobile Application",
      description: "Native mobile app for iOS and Android",
      category: "mobile",
      status: "development",
      version: "0.8.0",
      dependencies: ["push-notifications", "offline-sync"],
      permissions: ["mobile.access"],
      settings: { offlineMode: true, pushEnabled: false }
    },
    {
      id: "api-gateway",
      name: "API Gateway",
      description: "External API access and integration layer",
      category: "integration",
      status: "active",
      version: "3.2.1",
      dependencies: ["authentication", "rate-limiting"],
      permissions: ["api.read", "api.write", "api.admin"],
      settings: { rateLimit: 1000, enableDocs: true }
    },
    {
      id: "analytics-dashboard",
      name: "Analytics Dashboard",
      description: "Advanced analytics and reporting capabilities",
      category: "analytics",
      status: "active",
      version: "2.0.5",
      dependencies: ["data-warehouse", "charting"],
      permissions: ["analytics.view", "analytics.export"],
      settings: { realtimeUpdates: true, exportFormats: ["pdf", "excel"] }
    },
    {
      id: "workflow-automation",
      name: "Workflow Automation",
      description: "Automated workflows and business process management",
      category: "automation",
      status: "beta",
      version: "1.5.0-beta.1",
      dependencies: ["rule-engine", "notifications"],
      permissions: ["workflow.create", "workflow.execute"],
      settings: { maxSteps: 50, enableScheduling: true }
    }
  ]);

  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'inactive': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'development': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'beta': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'search': return <Search className="h-4 w-4" />;
      case 'productivity': return <Zap className="h-4 w-4" />;
      case 'mobile': return <Smartphone className="h-4 w-4" />;
      case 'integration': return <Globe className="h-4 w-4" />;
      case 'analytics': return <BarChart3 className="h-4 w-4" />;
      case 'automation': return <Settings className="h-4 w-4" />;
      default: return <Package className="h-4 w-4" />;
    }
  };

  const toggleFeature = (id: string) => {
    setFeatures(prev => prev.map(feature => 
      feature.id === id 
        ? { ...feature, status: feature.status === 'active' ? 'inactive' : 'active' }
        : feature
    ));
  };

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Feature Manager"
        subtitle="Manage system features, modules, and integrations"
        badges={[
          { text: "IT Tools", variant: "warning" },
          { text: `${features.length} Features`, variant: "info" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="deployment">Deployment</TabsTrigger>
        </TabsList>

        {/* Feature Management */}
        <TabsContent value="features" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <Input placeholder="Search features..." className="w-64" />
              <Select>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="search">Search</SelectItem>
                  <SelectItem value="productivity">Productivity</SelectItem>
                  <SelectItem value="mobile">Mobile</SelectItem>
                  <SelectItem value="integration">Integration</SelectItem>
                  <SelectItem value="analytics">Analytics</SelectItem>
                  <SelectItem value="automation">Automation</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="beta">Beta</SelectItem>
                  <SelectItem value="development">Development</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Feature
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <ModernCard key={feature.id} interactive onClick={() => setSelectedFeature(feature)}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(feature.category)}
                      <Badge className={getStatusColor(feature.status)}>
                        {feature.status}
                      </Badge>
                    </div>
                    <span className="text-xs text-gray-500">v{feature.version}</span>
                  </div>
                  <CardTitle className="text-lg">{feature.name}</CardTitle>
                  <CardDescription className="text-sm">{feature.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Dependencies</span>
                    <span className="font-medium">{feature.dependencies.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Permissions</span>
                    <span className="font-medium">{feature.permissions.length}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={feature.status === 'active' ? 'destructive' : 'default'}
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFeature(feature.id);
                      }}
                      className="flex-1"
                    >
                      {feature.status === 'active' ? <Pause className="h-3 w-3 mr-1" /> : <Play className="h-3 w-3 mr-1" />}
                      {feature.status === 'active' ? 'Disable' : 'Enable'}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Settings className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>
        </TabsContent>

        {/* Feature Marketplace */}
        <TabsContent value="marketplace" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Feature Marketplace
              </CardTitle>
              <CardDescription>Discover and install new features and modules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    name: "Document Management",
                    description: "Advanced document storage and management system",
                    category: "productivity",
                    price: "Free",
                    rating: 4.8,
                    downloads: 1250
                  },
                  {
                    name: "AI Assistant",
                    description: "Intelligent assistant for automated tasks",
                    category: "ai",
                    price: "$29/mo",
                    rating: 4.9,
                    downloads: 890
                  },
                  {
                    name: "Video Conferencing",
                    description: "Built-in video calls and screen sharing",
                    category: "communication",
                    price: "$15/mo",
                    rating: 4.6,
                    downloads: 2100
                  }
                ].map((item, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-bold text-blue-600">{item.price}</span>
                      <div className="flex items-center gap-1 text-sm">
                        <span>⭐ {item.rating}</span>
                        <span className="text-gray-500">({item.downloads})</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full mt-3">
                      <Download className="h-4 w-4 mr-2" />
                      Install
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Development Tools */}
        <TabsContent value="development" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Development Environment
                </CardTitle>
                <CardDescription>Tools for creating custom features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col">
                    <FileCode className="h-6 w-6 mb-2" />
                    <span>Code Editor</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <GitBranch className="h-6 w-6 mb-2" />
                    <span>Version Control</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Monitor className="h-6 w-6 mb-2" />
                    <span>Testing Suite</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Package className="h-6 w-6 mb-2" />
                    <span>Package Manager</span>
                  </Button>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Puzzle className="h-5 w-5" />
                  Feature Templates
                </CardTitle>
                <CardDescription>Start with pre-built feature templates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Dashboard Widget", type: "widget" },
                  { name: "API Endpoint", type: "api" },
                  { name: "Background Job", type: "job" },
                  { name: "Authentication Provider", type: "auth" }
                ].map((template) => (
                  <div key={template.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{template.name}</h4>
                      <p className="text-sm text-gray-500">{template.type}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Plus className="h-3 w-3 mr-1" />
                      Use Template
                    </Button>
                  </div>
                ))}
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Integrations */}
        <TabsContent value="integrations" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                External Integrations
              </CardTitle>
              <CardDescription>Connect with external services and APIs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: "Microsoft 365", status: "connected", icon: "🟦" },
                  { name: "Google Workspace", status: "available", icon: "🔵" },
                  { name: "Salesforce", status: "available", icon: "🔷" },
                  { name: "Slack", status: "connected", icon: "🟣" },
                  { name: "Jira", status: "available", icon: "🔵" },
                  { name: "GitHub", status: "connected", icon: "⚫" }
                ].map((integration) => (
                  <div key={integration.name} className="border rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{integration.icon}</span>
                      <div>
                        <h4 className="font-medium">{integration.name}</h4>
                        <Badge 
                          className={integration.status === 'connected' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                        >
                          {integration.status}
                        </Badge>
                      </div>
                    </div>
                    <Button 
                      variant={integration.status === 'connected' ? 'destructive' : 'default'}
                      size="sm"
                      className="w-full"
                    >
                      {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Deployment */}
        <TabsContent value="deployment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  Deployment Pipeline
                </CardTitle>
                <CardDescription>Manage feature deployments and rollouts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {[
                    { stage: "Development", status: "complete", features: 3 },
                    { stage: "Testing", status: "in-progress", features: 2 },
                    { stage: "Staging", status: "pending", features: 1 },
                    { stage: "Production", status: "pending", features: 0 }
                  ].map((stage) => (
                    <div key={stage.stage} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{stage.stage}</h4>
                        <p className="text-sm text-gray-500">{stage.features} features</p>
                      </div>
                      <Badge className={
                        stage.status === 'complete' ? 'bg-green-100 text-green-800' :
                        stage.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {stage.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5" />
                  Environment Management
                </CardTitle>
                <CardDescription>Manage deployment environments</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Monitor className="h-6 w-6 mb-2" />
                    <span>Development</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Shield className="h-6 w-6 mb-2" />
                    <span>Testing</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Database className="h-6 w-6 mb-2" />
                    <span>Staging</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex flex-col">
                    <Rocket className="h-6 w-6 mb-2" />
                    <span>Production</span>
                  </Button>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>
      </Tabs>

      {/* Feature Details Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={() => setSelectedFeature(null)}>
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full m-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">{selectedFeature.name}</h3>
              <Button variant="ghost" onClick={() => setSelectedFeature(null)}>×</Button>
            </div>
            <p className="text-gray-600 mb-4">{selectedFeature.description}</p>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <Label className="text-sm font-medium">Status</Label>
                <Badge className={getStatusColor(selectedFeature.status)}>
                  {selectedFeature.status}
                </Badge>
              </div>
              <div>
                <Label className="text-sm font-medium">Version</Label>
                <p>{selectedFeature.version}</p>
              </div>
            </div>
            <div className="space-y-3">
              <div>
                <Label className="text-sm font-medium">Dependencies</Label>
                <div className="flex gap-2 mt-1">
                  {selectedFeature.dependencies.map((dep) => (
                    <Badge key={dep} variant="outline">{dep}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Permissions</Label>
                <div className="flex gap-2 mt-1">
                  {selectedFeature.permissions.map((perm) => (
                    <Badge key={perm} variant="outline">{perm}</Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <Button>Configure</Button>
              <Button variant="outline">Documentation</Button>
              <Button variant="outline">Settings</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}