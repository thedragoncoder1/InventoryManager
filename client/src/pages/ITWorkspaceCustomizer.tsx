import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { 
  Layout, 
  Palette, 
  Monitor, 
  Grid, 
  Sidebar, 
  Move,
  Resize,
  Eye,
  EyeOff,
  Settings,
  Save,
  RotateCcw,
  Copy,
  Download,
  Upload,
  Layers,
  MousePointer,
  Maximize,
  Minimize
} from "lucide-react";

interface WidgetConfig {
  id: string;
  name: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  visible: boolean;
  color: string;
  type: string;
}

export default function ITWorkspaceCustomizer() {
  const [activeTab, setActiveTab] = useState("layout");
  const [widgets, setWidgets] = useState<WidgetConfig[]>([
    { id: "asset-overview", name: "Asset Overview", position: { x: 0, y: 0 }, size: { width: 2, height: 1 }, visible: true, color: "blue", type: "chart" },
    { id: "recent-activity", name: "Recent Activity", position: { x: 2, y: 0 }, size: { width: 2, height: 2 }, visible: true, color: "green", type: "list" },
    { id: "pending-tasks", name: "Pending Tasks", position: { x: 0, y: 1 }, size: { width: 2, height: 1 }, visible: true, color: "amber", type: "counter" },
    { id: "system-health", name: "System Health", position: { x: 4, y: 0 }, size: { width: 1, height: 1 }, visible: false, color: "red", type: "status" }
  ]);

  const [layoutSettings, setLayoutSettings] = useState({
    gridSize: 12,
    spacing: 16,
    autoLayout: false,
    responsive: true,
    density: "comfortable"
  });

  const [themeSettings, setThemeSettings] = useState({
    primaryColor: "#3B82F6",
    secondaryColor: "#10B981",
    backgroundColor: "#FFFFFF",
    fontFamily: "Inter",
    fontSize: 14,
    borderRadius: 8
  });

  const updateWidget = (id: string, updates: Partial<WidgetConfig>) => {
    setWidgets(prev => prev.map(widget => 
      widget.id === id ? { ...widget, ...updates } : widget
    ));
  };

  const addNewWidget = () => {
    const newWidget: WidgetConfig = {
      id: `widget-${Date.now()}`,
      name: "New Widget",
      position: { x: 0, y: 0 },
      size: { width: 2, height: 1 },
      visible: true,
      color: "blue",
      type: "custom"
    };
    setWidgets(prev => [...prev, newWidget]);
  };

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Workspace Customizer"
        subtitle="Customize your dashboard layout, widgets, and appearance"
        badges={[
          { text: "IT Tools", variant: "warning" },
          { text: "Advanced", variant: "info" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="layout">Layout</TabsTrigger>
          <TabsTrigger value="widgets">Widgets</TabsTrigger>
          <TabsTrigger value="themes">Themes</TabsTrigger>
          <TabsTrigger value="responsive">Responsive</TabsTrigger>
          <TabsTrigger value="preview">Preview</TabsTrigger>
        </TabsList>

        {/* Layout Configuration */}
        <TabsContent value="layout" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Grid className="h-5 w-5" />
                  Grid Settings
                </CardTitle>
                <CardDescription>Configure the dashboard grid system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Grid Columns: {layoutSettings.gridSize}</Label>
                    <Slider
                      value={[layoutSettings.gridSize]}
                      onValueChange={([value]) => setLayoutSettings(prev => ({ ...prev, gridSize: value }))}
                      min={6}
                      max={24}
                      step={2}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Grid Spacing: {layoutSettings.spacing}px</Label>
                    <Slider
                      value={[layoutSettings.spacing]}
                      onValueChange={([value]) => setLayoutSettings(prev => ({ ...prev, spacing: value }))}
                      min={8}
                      max={32}
                      step={4}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="density">Layout Density</Label>
                    <Select 
                      value={layoutSettings.density} 
                      onValueChange={(value) => setLayoutSettings(prev => ({ ...prev, density: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="comfortable">Comfortable</SelectItem>
                        <SelectItem value="spacious">Spacious</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-layout">Auto Layout</Label>
                      <p className="text-sm text-gray-500">Automatically arrange widgets</p>
                    </div>
                    <Switch
                      id="auto-layout"
                      checked={layoutSettings.autoLayout}
                      onCheckedChange={(checked) => setLayoutSettings(prev => ({ ...prev, autoLayout: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="responsive">Responsive Design</Label>
                      <p className="text-sm text-gray-500">Adapt to screen sizes</p>
                    </div>
                    <Switch
                      id="responsive"
                      checked={layoutSettings.responsive}
                      onCheckedChange={(checked) => setLayoutSettings(prev => ({ ...prev, responsive: checked }))}
                    />
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layout className="h-5 w-5" />
                  Layout Templates
                </CardTitle>
                <CardDescription>Choose from pre-designed layouts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Dashboard", description: "Standard dashboard layout" },
                    { name: "Analytics", description: "Chart-focused layout" },
                    { name: "Minimal", description: "Clean, minimal design" },
                    { name: "Executive", description: "High-level overview" }
                  ].map((template) => (
                    <Button
                      key={template.name}
                      variant="outline"
                      className="h-20 flex flex-col items-start p-4"
                    >
                      <span className="font-medium">{template.name}</span>
                      <span className="text-xs text-gray-500">{template.description}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Widget Management */}
        <TabsContent value="widgets" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Layers className="h-5 w-5" />
                    Widget Library
                  </CardTitle>
                  <CardDescription>Manage and configure dashboard widgets</CardDescription>
                </div>
                <Button onClick={addNewWidget}>
                  <Layers className="h-4 w-4 mr-2" />
                  Add Widget
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {widgets.map((widget) => (
                  <div key={widget.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded bg-${widget.color}-500`} />
                      <div>
                        <h4 className="font-medium">{widget.name}</h4>
                        <p className="text-sm text-gray-500">
                          {widget.size.width}x{widget.size.height} • {widget.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateWidget(widget.id, { visible: !widget.visible })}
                      >
                        {widget.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Move className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle>Available Widgets</CardTitle>
                <CardDescription>Drag widgets to add them to your dashboard</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: "Chart Widget", type: "chart", icon: "📊" },
                    { name: "List Widget", type: "list", icon: "📋" },
                    { name: "Counter Widget", type: "counter", icon: "🔢" },
                    { name: "Status Widget", type: "status", icon: "🚦" },
                    { name: "Calendar Widget", type: "calendar", icon: "📅" },
                    { name: "Map Widget", type: "map", icon: "🗺️" }
                  ].map((widgetType) => (
                    <Button
                      key={widgetType.name}
                      variant="outline"
                      className="h-16 flex flex-col"
                    >
                      <span className="text-2xl">{widgetType.icon}</span>
                      <span className="text-xs">{widgetType.name}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle>Widget Properties</CardTitle>
                <CardDescription>Configure selected widget properties</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="widget-title">Widget Title</Label>
                  <Input id="widget-title" placeholder="Enter widget title" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="widget-width">Width</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Auto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Column</SelectItem>
                        <SelectItem value="2">2 Columns</SelectItem>
                        <SelectItem value="3">3 Columns</SelectItem>
                        <SelectItem value="4">4 Columns</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="widget-height">Height</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Auto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Row</SelectItem>
                        <SelectItem value="2">2 Rows</SelectItem>
                        <SelectItem value="3">3 Rows</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="widget-color">Color Theme</Label>
                  <div className="flex gap-2">
                    {['blue', 'green', 'purple', 'red', 'amber'].map(color => (
                      <div
                        key={color}
                        className={`w-8 h-8 rounded-lg bg-${color}-500 cursor-pointer border-2 border-transparent hover:border-gray-300`}
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>
        </TabsContent>

        {/* Theme Customization */}
        <TabsContent value="themes" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Color Scheme
                </CardTitle>
                <CardDescription>Customize the application colors</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="primary-color">Primary Color</Label>
                    <div className="flex items-center gap-4">
                      <Input
                        id="primary-color"
                        type="color"
                        value={themeSettings.primaryColor}
                        onChange={(e) => setThemeSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-16 h-10"
                      />
                      <Input
                        value={themeSettings.primaryColor}
                        onChange={(e) => setThemeSettings(prev => ({ ...prev, primaryColor: e.target.value }))}
                        placeholder="#3B82F6"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="secondary-color">Secondary Color</Label>
                    <div className="flex items-center gap-4">
                      <Input
                        id="secondary-color"
                        type="color"
                        value={themeSettings.secondaryColor}
                        onChange={(e) => setThemeSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                        className="w-16 h-10"
                      />
                      <Input
                        value={themeSettings.secondaryColor}
                        onChange={(e) => setThemeSettings(prev => ({ ...prev, secondaryColor: e.target.value }))}
                        placeholder="#10B981"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="background-color">Background Color</Label>
                    <div className="flex items-center gap-4">
                      <Input
                        id="background-color"
                        type="color"
                        value={themeSettings.backgroundColor}
                        onChange={(e) => setThemeSettings(prev => ({ ...prev, backgroundColor: e.target.value }))}
                        className="w-16 h-10"
                      />
                      <Input
                        value={themeSettings.backgroundColor}
                        onChange={(e) => setThemeSettings(prev => ({ ...prev, backgroundColor: e.target.value }))}
                        placeholder="#FFFFFF"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Typography & Spacing
                </CardTitle>
                <CardDescription>Configure fonts and spacing</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="font-family">Font Family</Label>
                    <Select 
                      value={themeSettings.fontFamily}
                      onValueChange={(value) => setThemeSettings(prev => ({ ...prev, fontFamily: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Inter">Inter</SelectItem>
                        <SelectItem value="Roboto">Roboto</SelectItem>
                        <SelectItem value="Open Sans">Open Sans</SelectItem>
                        <SelectItem value="Lato">Lato</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Font Size: {themeSettings.fontSize}px</Label>
                    <Slider
                      value={[themeSettings.fontSize]}
                      onValueChange={([value]) => setThemeSettings(prev => ({ ...prev, fontSize: value }))}
                      min={12}
                      max={18}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Border Radius: {themeSettings.borderRadius}px</Label>
                    <Slider
                      value={[themeSettings.borderRadius]}
                      onValueChange={([value]) => setThemeSettings(prev => ({ ...prev, borderRadius: value }))}
                      min={0}
                      max={16}
                      step={2}
                      className="w-full"
                    />
                  </div>
                </div>
              </CardContent>
            </ModernCard>
          </div>

          <ModernCard>
            <CardHeader>
              <CardTitle>Theme Presets</CardTitle>
              <CardDescription>Quick theme configurations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: "Default", primary: "#3B82F6", secondary: "#10B981" },
                  { name: "Dark", primary: "#1F2937", secondary: "#374151" },
                  { name: "Purple", primary: "#8B5CF6", secondary: "#A78BFA" },
                  { name: "Government", primary: "#DC2626", secondary: "#F59E0B" }
                ].map((preset) => (
                  <Button
                    key={preset.name}
                    variant="outline"
                    className="h-20 flex flex-col"
                    onClick={() => setThemeSettings(prev => ({
                      ...prev,
                      primaryColor: preset.primary,
                      secondaryColor: preset.secondary
                    }))}
                  >
                    <div className="flex gap-1 mb-2">
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: preset.primary }}
                      />
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: preset.secondary }}
                      />
                    </div>
                    <span className="text-sm">{preset.name}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Responsive Design */}
        <TabsContent value="responsive" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle>Responsive Breakpoints</CardTitle>
              <CardDescription>Configure how the layout adapts to different screen sizes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Mobile", size: "< 768px", cols: 1 },
                  { name: "Tablet", size: "768px - 1024px", cols: 2 },
                  { name: "Desktop", size: "> 1024px", cols: 4 }
                ].map((breakpoint) => (
                  <div key={breakpoint.name} className="border rounded-lg p-4">
                    <h4 className="font-medium">{breakpoint.name}</h4>
                    <p className="text-sm text-gray-500 mb-4">{breakpoint.size}</p>
                    <div className="space-y-2">
                      <Label>Columns: {breakpoint.cols}</Label>
                      <Slider
                        value={[breakpoint.cols]}
                        min={1}
                        max={6}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Preview */}
        <TabsContent value="preview" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
              <CardDescription>Preview your customized workspace</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[400px]">
                <div className="grid grid-cols-4 gap-4 h-full">
                  {widgets.filter(w => w.visible).map((widget) => (
                    <div
                      key={widget.id}
                      className={`border rounded-lg p-4 bg-${widget.color}-50 border-${widget.color}-200`}
                      style={{
                        gridColumn: `span ${widget.size.width}`,
                        gridRow: `span ${widget.size.height}`
                      }}
                    >
                      <h4 className="font-medium">{widget.name}</h4>
                      <p className="text-sm text-gray-500">Widget content preview</p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Save className="h-4 w-4 mr-2" />
          Save Configuration
        </Button>
        <Button variant="outline">
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset to Default
        </Button>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export Config
        </Button>
        <Button variant="outline">
          <Upload className="h-4 w-4 mr-2" />
          Import Config
        </Button>
      </div>
    </div>
  );
}