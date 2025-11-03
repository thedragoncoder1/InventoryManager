import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Edit,
  Trash2,
  Code,
  Layout,
  Settings,
  Eye,
  Save,
  Copy,
  FileText,
  Palette,
  Layers,
  Grid,
  Monitor,
  Smartphone,
  Tablet
} from "lucide-react";

interface CustomPage {
  id: string;
  name: string;
  slug: string;
  description: string;
  template: string;
  status: "draft" | "published" | "archived";
  permissions: string[];
  createdAt: string;
  lastModified: string;
  author: string;
}

interface PageTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  preview: string;
  code: string;
}

const mockPages: CustomPage[] = [
  {
    id: "1",
    name: "Asset Tracking Dashboard",
    slug: "asset-tracking",
    description: "Custom dashboard for real-time asset location tracking",
    template: "dashboard",
    status: "published",
    permissions: ["admin", "manager"],
    createdAt: "2025-01-07",
    lastModified: "2025-01-07",
    author: "IT Admin"
  },
  {
    id: "2",
    name: "Compliance Report Generator",
    slug: "compliance-reports",
    description: "Automated compliance report generation tool",
    template: "form",
    status: "draft",
    permissions: ["admin"],
    createdAt: "2025-01-06",
    lastModified: "2025-01-07",
    author: "IT Admin"
  },
  {
    id: "3",
    name: "Inventory Alerts Center",
    slug: "inventory-alerts",
    description: "Centralized alert management for inventory thresholds",
    template: "notification",
    status: "published",
    permissions: ["admin", "manager", "staff"],
    createdAt: "2025-01-05",
    lastModified: "2025-01-06",
    author: "IT Admin"
  }
];

const pageTemplates: PageTemplate[] = [
  {
    id: "dashboard",
    name: "Dashboard Template",
    description: "Interactive dashboard with charts and metrics",
    category: "Analytics",
    preview: "/api/templates/dashboard-preview.png",
    code: `
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CustomDashboard() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Custom Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Metric 1</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
          </CardContent>
        </Card>
        {/* Add more cards */}
      </div>
    </div>
  );
}
    `
  },
  {
    id: "form",
    name: "Form Template",
    description: "Interactive form with validation",
    category: "Forms",
    preview: "/api/templates/form-preview.png",
    code: `
import React from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CustomForm() {
  const form = useForm();
  
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Custom Form</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <Input placeholder="Enter data..." />
          <Button type="submit">Submit</Button>
        </form>
      </CardContent>
    </Card>
  );
}
    `
  },
  {
    id: "table",
    name: "Data Table Template",
    description: "Sortable data table with pagination",
    category: "Data",
    preview: "/api/templates/table-preview.png",
    code: `
import React from 'react';
import { DataTable } from '@/components/tables/DataTable';

export default function CustomTable() {
  const columns = [
    { accessorKey: 'name', header: 'Name' },
    { accessorKey: 'status', header: 'Status' },
    { accessorKey: 'date', header: 'Date' }
  ];
  
  const data = [
    { name: 'Item 1', status: 'Active', date: '2025-01-07' }
  ];
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Custom Table</h1>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
    `
  }
];

export function CustomPageBuilder() {
  const [pages, setPages] = useState<CustomPage[]>(mockPages);
  const [selectedPage, setSelectedPage] = useState<CustomPage | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("pages");
  const [previewDevice, setPreviewDevice] = useState("desktop");

  const handleCreatePage = (pageData: Partial<CustomPage>) => {
    const newPage: CustomPage = {
      id: Math.random().toString(36).substr(2, 9),
      name: pageData.name || "New Page",
      slug: pageData.slug || "new-page",
      description: pageData.description || "",
      template: pageData.template || "dashboard",
      status: "draft",
      permissions: pageData.permissions || ["admin"],
      createdAt: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString().split('T')[0],
      author: "IT Admin"
    };
    setPages([...pages, newPage]);
    setIsCreateDialogOpen(false);
  };

  const handleDeletePage = (pageId: string) => {
    setPages(pages.filter(p => p.id !== pageId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published": return "bg-green-100 text-green-800";
      case "draft": return "bg-yellow-100 text-yellow-800";
      case "archived": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getDeviceIcon = (device: string) => {
    switch (device) {
      case "mobile": return <Smartphone className="h-4 w-4" />;
      case "tablet": return <Tablet className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Custom Page Builder</h2>
          <p className="text-gray-600">Create and manage custom pages and features</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Page
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Custom Page</DialogTitle>
            </DialogHeader>
            <CreatePageForm onSubmit={handleCreatePage} templates={pageTemplates} />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="builder">Builder</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="pages" className="space-y-6">
          <div className="grid gap-6">
            {pages.map((page) => (
              <Card key={page.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {page.name}
                        <Badge className={getStatusColor(page.status)}>
                          {page.status}
                        </Badge>
                      </CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{page.description}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Last modified: {page.lastModified} by {page.author}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setSelectedPage(page)}>
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleDeletePage(page.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>URL: /{page.slug}</span>
                    <span>Template: {page.template}</span>
                    <span>Permissions: {page.permissions.join(", ")}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageTemplates.map((template) => (
              <Card key={template.id} className="group cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <Badge variant="secondary" className="mt-1">{template.category}</Badge>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-gray-600">{template.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 rounded-lg p-4 mb-4">
                    <div className="bg-white rounded border h-32 flex items-center justify-center text-gray-400">
                      <Layout className="h-8 w-8" />
                      <span className="ml-2">Preview</span>
                    </div>
                  </div>
                  <Button className="w-full">
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="builder" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Visual Page Builder
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-96">
                {/* Component Palette */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold mb-4">Components</h3>
                  <div className="space-y-2">
                    <div className="bg-white p-2 rounded border cursor-pointer hover:bg-blue-50">
                      <Grid className="h-4 w-4 inline mr-2" />
                      Grid Layout
                    </div>
                    <div className="bg-white p-2 rounded border cursor-pointer hover:bg-blue-50">
                      <FileText className="h-4 w-4 inline mr-2" />
                      Text Block
                    </div>
                    <div className="bg-white p-2 rounded border cursor-pointer hover:bg-blue-50">
                      <Layers className="h-4 w-4 inline mr-2" />
                      Card Component
                    </div>
                  </div>
                </div>

                {/* Canvas */}
                <div className="lg:col-span-2 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Layout className="h-12 w-12 mx-auto mb-4" />
                    <p>Drag components here to build your page</p>
                  </div>
                </div>

                {/* Properties Panel */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold mb-4">Properties</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-xs">Background Color</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-6 h-6 bg-blue-500 rounded border"></div>
                        <span className="text-sm">#3B82F6</span>
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs">Padding</Label>
                      <Input className="mt-1" defaultValue="16" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Controls */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Preview:</span>
                  <Button
                    variant={previewDevice === "desktop" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPreviewDevice("desktop")}
                  >
                    {getDeviceIcon("desktop")}
                  </Button>
                  <Button
                    variant={previewDevice === "tablet" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPreviewDevice("tablet")}
                  >
                    {getDeviceIcon("tablet")}
                  </Button>
                  <Button
                    variant={previewDevice === "mobile" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPreviewDevice("mobile")}
                  >
                    {getDeviceIcon("mobile")}
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                  <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Save Page
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Page Builder Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Enable Visual Builder</Label>
                  <p className="text-sm text-gray-600">Allow drag-and-drop page building</p>
                </div>
                <Switch defaultChecked />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Auto-save Changes</Label>
                  <p className="text-sm text-gray-600">Automatically save changes every 30 seconds</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Version Control</Label>
                  <p className="text-sm text-gray-600">Keep history of page changes</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div>
                <Label className="text-base">Default Template</Label>
                <Select defaultValue="dashboard">
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dashboard">Dashboard Template</SelectItem>
                    <SelectItem value="form">Form Template</SelectItem>
                    <SelectItem value="table">Data Table Template</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-base">Allowed File Types</Label>
                <p className="text-sm text-gray-600 mb-2">File types allowed for upload in custom pages</p>
                <Input defaultValue=".jpg,.png,.pdf,.xlsx,.docx" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CreatePageForm({ onSubmit, templates }: { onSubmit: (data: any) => void; templates: PageTemplate[] }) {
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    template: "dashboard",
    permissions: ["admin"]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="name">Page Name</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Enter page name"
        />
      </div>

      <div>
        <Label htmlFor="slug">URL Slug</Label>
        <Input
          id="slug"
          value={formData.slug}
          onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
          placeholder="url-friendly-name"
        />
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Describe the purpose of this page"
        />
      </div>

      <div>
        <Label htmlFor="template">Template</Label>
        <Select value={formData.template} onValueChange={(value) => setFormData({ ...formData, template: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {templates.map((template) => (
              <SelectItem key={template.id} value={template.id}>
                {template.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline">Cancel</Button>
        <Button type="submit">Create Page</Button>
      </div>
    </form>
  );
}

export default CustomPageBuilder;