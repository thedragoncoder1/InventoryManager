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
import { Separator } from "@/components/ui/separator";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { 
  Settings, 
  Monitor, 
  Palette, 
  Code, 
  Database, 
  Shield, 
  Bell, 
  Globe, 
  Zap,
  Plus,
  Edit,
  Trash2,
  Save,
  RefreshCw,
  Download,
  Upload,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Server,
  HardDrive,
  Wifi,
  Activity
} from "lucide-react";

export default function ITAdminPanel() {
  const [activeTab, setActiveTab] = useState("workspace");
  const [customButtons, setCustomButtons] = useState([
    { id: 1, name: "Quick Asset Search", action: "/asset-search", color: "blue", enabled: true },
    { id: 2, name: "Emergency Maintenance", action: "/emergency-maintenance", color: "red", enabled: true },
    { id: 3, name: "Bulk Import", action: "/bulk-import", color: "green", enabled: false }
  ]);

  const [workspaceSettings, setWorkspaceSettings] = useState({
    theme: "light",
    layout: "sidebar",
    density: "comfortable",
    autoSave: true,
    notifications: true,
    shortcuts: true
  });

  return (
    <div className="space-y-6">
      <ModernHeader
        title="IT Administration Panel"
        subtitle="System customization and feature management for IT administrators"
        badges={[
          { text: "IT Admin", variant: "warning" },
          { text: "Advanced", variant: "info" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="workspace">Workspace</TabsTrigger>
          <TabsTrigger value="buttons">Custom Buttons</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
          <TabsTrigger value="database">Database</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
        </TabsList>

        {/* Workspace Customization */}
        <TabsContent value="workspace" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Interface Settings
                </CardTitle>
                <CardDescription>Customize the user interface and layout</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="theme">Theme</Label>
                    <Select value={workspaceSettings.theme} onValueChange={(value) => 
                      setWorkspaceSettings(prev => ({ ...prev, theme: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto</SelectItem>
                        <SelectItem value="government">Government</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="layout">Layout Style</Label>
                    <Select value={workspaceSettings.layout} onValueChange={(value) => 
                      setWorkspaceSettings(prev => ({ ...prev, layout: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sidebar">Sidebar</SelectItem>
                        <SelectItem value="topbar">Top Bar</SelectItem>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="minimal">Minimal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-save">Auto Save</Label>
                      <p className="text-sm text-gray-500">Automatically save changes</p>
                    </div>
                    <Switch
                      id="auto-save"
                      checked={workspaceSettings.autoSave}
                      onCheckedChange={(checked) => 
                        setWorkspaceSettings(prev => ({ ...prev, autoSave: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="notifications">Push Notifications</Label>
                      <p className="text-sm text-gray-500">Enable system notifications</p>
                    </div>
                    <Switch
                      id="notifications"
                      checked={workspaceSettings.notifications}
                      onCheckedChange={(checked) => 
                        setWorkspaceSettings(prev => ({ ...prev, notifications: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="shortcuts">Keyboard Shortcuts</Label>
                      <p className="text-sm text-gray-500">Enable keyboard shortcuts</p>
                    </div>
                    <Switch
                      id="shortcuts"
                      checked={workspaceSettings.shortcuts}
                      onCheckedChange={(checked) => 
                        setWorkspaceSettings(prev => ({ ...prev, shortcuts: checked }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Visual Customization
                </CardTitle>
                <CardDescription>Customize colors and branding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Primary Color</Label>
                    <div className="flex gap-2">
                      {['blue', 'green', 'purple', 'red', 'orange'].map(color => (
                        <div
                          key={color}
                          className={`w-8 h-8 rounded-lg bg-${color}-500 cursor-pointer border-2 border-transparent hover:border-gray-300`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="logo-url">Custom Logo URL</Label>
                    <Input id="logo-url" placeholder="https://example.com/logo.png" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand-name">Brand Name</Label>
                    <Input id="brand-name" defaultValue="Info-T (JPVPK)" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="brand-tagline">Brand Tagline</Label>
                    <Input id="brand-tagline" defaultValue="Malaysian Government Asset & Store Management" />
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>

          <div className="flex gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Save className="h-4 w-4 mr-2" />
              Save Workspace Settings
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset to Default
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Settings
            </Button>
          </div>
        </TabsContent>

        {/* Custom Buttons */}
        <TabsContent value="buttons" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    Custom Action Buttons
                  </CardTitle>
                  <CardDescription>Create and manage custom buttons for quick actions</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Button
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customButtons.map((button) => (
                  <div key={button.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded bg-${button.color}-500`} />
                      <div>
                        <h4 className="font-medium">{button.name}</h4>
                        <p className="text-sm text-gray-500">{button.action}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={button.enabled} />
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>

          <ModernCard>
            <CardHeader>
              <CardTitle>Create New Button</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="button-name">Button Name</Label>
                  <Input id="button-name" placeholder="Quick Action" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="button-action">Action/Route</Label>
                  <Input id="button-action" placeholder="/custom-action" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="button-color">Color</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="blue">Blue</SelectItem>
                      <SelectItem value="green">Green</SelectItem>
                      <SelectItem value="red">Red</SelectItem>
                      <SelectItem value="purple">Purple</SelectItem>
                      <SelectItem value="orange">Orange</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="button-size">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sm">Small</SelectItem>
                      <SelectItem value="md">Medium</SelectItem>
                      <SelectItem value="lg">Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="button-position">Position</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select position" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="header">Header</SelectItem>
                      <SelectItem value="sidebar">Sidebar</SelectItem>
                      <SelectItem value="dashboard">Dashboard</SelectItem>
                      <SelectItem value="floating">Floating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="button-description">Description</Label>
                <Textarea id="button-description" placeholder="Button description for tooltips..." />
              </div>
              <Button>Create Button</Button>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Features Management */}
        <TabsContent value="features" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5" />
                  Feature Toggles
                </CardTitle>
                <CardDescription>Enable or disable system features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Advanced Search", enabled: true, description: "Enhanced search with filters" },
                  { name: "QR Code Generation", enabled: true, description: "Generate QR codes for assets" },
                  { name: "Bulk Operations", enabled: false, description: "Bulk import/export features" },
                  { name: "API Access", enabled: true, description: "External API integration" },
                  { name: "Mobile App Sync", enabled: false, description: "Mobile application support" },
                  { name: "Offline Mode", enabled: false, description: "Work without internet" }
                ].map((feature, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{feature.name}</h4>
                      <p className="text-sm text-gray-500">{feature.description}</p>
                    </div>
                    <Switch checked={feature.enabled} />
                  </div>
                ))}
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>Configure security and access controls</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-gray-500">Require 2FA for admin users</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Session Timeout</Label>
                    <p className="text-sm text-gray-500">Auto logout after inactivity</p>
                  </div>
                  <Select>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="30 min" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 min</SelectItem>
                      <SelectItem value="30">30 min</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Login Attempts</Label>
                    <p className="text-sm text-gray-500">Max failed login attempts</p>
                  </div>
                  <Select>
                    <SelectTrigger className="w-20">
                      <SelectValue placeholder="3" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3</SelectItem>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Audit Logging</Label>
                    <p className="text-sm text-gray-500">Log all user actions</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* System Configuration */}
        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="h-5 w-5" />
                  System Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="font-medium">Version</Label>
                    <p className="text-gray-600">Info-T v2.5.0</p>
                  </div>
                  <div>
                    <Label className="font-medium">Environment</Label>
                    <p className="text-gray-600">Production</p>
                  </div>
                  <div>
                    <Label className="font-medium">Uptime</Label>
                    <p className="text-gray-600">15 days, 3 hours</p>
                  </div>
                  <div>
                    <Label className="font-medium">Users Online</Label>
                    <p className="text-gray-600">24 active</p>
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "Asset Alerts",
                  "Maintenance Reminders", 
                  "Inspection Due",
                  "System Updates",
                  "Security Alerts"
                ].map((notification) => (
                  <div key={notification} className="flex items-center justify-between">
                    <Label>{notification}</Label>
                    <Switch />
                  </div>
                ))}
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Database Management */}
        <TabsContent value="database" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Database Operations
              </CardTitle>
              <CardDescription>Manage database operations and maintenance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-24 flex flex-col">
                  <Download className="h-6 w-6 mb-2" />
                  <span>Backup Database</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <Upload className="h-6 w-6 mb-2" />
                  <span>Restore Database</span>
                </Button>
                <Button variant="outline" className="h-24 flex flex-col">
                  <RefreshCw className="h-6 w-6 mb-2" />
                  <span>Optimize Database</span>
                </Button>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Monitoring */}
        <TabsContent value="monitoring" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  System Health
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "CPU Usage", value: "45%", status: "good" },
                  { name: "Memory Usage", value: "67%", status: "warning" },
                  { name: "Disk Space", value: "23%", status: "good" },
                  { name: "Network", value: "Normal", status: "good" }
                ].map((metric) => (
                  <div key={metric.name} className="flex items-center justify-between">
                    <span>{metric.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{metric.value}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        metric.status === 'good' ? 'bg-green-500' : 
                        metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                    </div>
                  </div>
                ))}
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Network Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { service: "Database Connection", status: "online" },
                  { service: "API Gateway", status: "online" },
                  { service: "File Storage", status: "online" },
                  { service: "Email Service", status: "warning" }
                ].map((service) => (
                  <div key={service.service} className="flex items-center justify-between">
                    <span>{service.service}</span>
                    <ModernBadge 
                      variant={service.status === 'online' ? 'success' : 'warning'}
                      size="sm"
                    >
                      {service.status}
                    </ModernBadge>
                  </div>
                ))}
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}