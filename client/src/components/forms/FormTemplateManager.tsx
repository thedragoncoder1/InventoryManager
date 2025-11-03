import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { KEWPAFormTemplates } from "./KEWPAFormTemplates";
import { KEWPSFormTemplates } from "./KEWPSFormTemplates";
import { 
  FileText, 
  Package, 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Eye, 
  Edit, 
  Copy,
  Building2,
  Truck,
  ClipboardCheck,
  Settings,
  Shield,
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  AlertTriangle
} from "lucide-react";

// Form metadata for all Malaysian Government forms
const ALL_FORM_TEMPLATES = {
  // KEW.PA Forms (Asset Management)
  'KEW.PA-1': {
    title: 'Asset Reception Record',
    description: 'Record of Asset Reception (Rekod Penerimaan Aset)',
    framework: 'kewpa',
    category: 'reception',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 12,
    component: KEWPAFormTemplates['KEW.PA-1']
  },
  'KEW.PA-2': {
    title: 'Asset Registration Certificate',
    description: 'Certificate of Asset Registration (Sijil Pendaftaran Aset)',
    framework: 'kewpa',
    category: 'registration',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 15,
    component: KEWPAFormTemplates['KEW.PA-2']
  },
  'KEW.PA-3': {
    title: 'Asset Register',
    description: 'Master Asset Register (Daftar Induk Aset)',
    framework: 'kewpa',
    category: 'register',
    complexity: 'high',
    estimatedTime: '25-30 minutes',
    requiredFields: 18,
    component: KEWPAFormTemplates['KEW.PA-3']
  },
  'KEW.PA-9': {
    title: 'Asset Transfer Form',
    description: 'Asset Transfer Documentation (Borang Pemindahan Aset)',
    framework: 'kewpa',
    category: 'movement',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 14,
    component: null // To be implemented
  },
  'KEW.PA-11': {
    title: 'Asset Inspection Schedule',
    description: 'Asset Inspection Planning (Jadual Pemeriksaan Aset)',
    framework: 'kewpa',
    category: 'inspection',
    complexity: 'low',
    estimatedTime: '10-15 minutes',
    requiredFields: 8,
    component: null // To be implemented
  },
  'KEW.PA-12': {
    title: 'Asset Inspection Report',
    description: 'Asset Inspection Report (Laporan Pemeriksaan Aset)',
    framework: 'kewpa',
    category: 'inspection',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 16,
    component: null // To be implemented
  },
  'KEW.PA-13': {
    title: 'Asset Inspection Certificate',
    description: 'Asset Inspection Certificate (Sijil Pemeriksaan Aset)',
    framework: 'kewpa',
    category: 'inspection',
    complexity: 'low',
    estimatedTime: '10-15 minutes',
    requiredFields: 10,
    component: null // To be implemented
  },
  'KEW.PA-14': {
    title: 'Asset Maintenance Schedule',
    description: 'Asset Maintenance Planning (Jadual Penyelenggaraan Aset)',
    framework: 'kewpa',
    category: 'maintenance',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 12,
    component: null // To be implemented
  },
  'KEW.PA-15': {
    title: 'Asset Maintenance Record',
    description: 'Asset Maintenance Record (Rekod Penyelenggaraan Aset)',
    framework: 'kewpa',
    category: 'maintenance',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 14,
    component: null // To be implemented
  },
  'KEW.PA-16': {
    title: 'Asset Maintenance Report',
    description: 'Asset Maintenance Report (Laporan Penyelenggaraan Aset)',
    framework: 'kewpa',
    category: 'maintenance',
    complexity: 'high',
    estimatedTime: '25-30 minutes',
    requiredFields: 18,
    component: null // To be implemented
  },
  'KEW.PA-17': {
    title: 'Asset Movement Authorization',
    description: 'Asset Movement Authorization (Kebenaran Pemindahan Aset)',
    framework: 'kewpa',
    category: 'movement',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 13,
    component: null // To be implemented
  },
  'KEW.PA-18': {
    title: 'Asset Movement Record',
    description: 'Asset Movement Record (Rekod Pemindahan Aset)',
    framework: 'kewpa',
    category: 'movement',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 15,
    component: null // To be implemented
  },
  'KEW.PA-19': {
    title: 'Asset Disposal Application',
    description: 'Asset Disposal Application (Permohonan Pelupusan Aset)',
    framework: 'kewpa',
    category: 'disposal',
    complexity: 'high',
    estimatedTime: '30-40 minutes',
    requiredFields: 20,
    component: null // To be implemented
  },
  'KEW.PA-20': {
    title: 'Asset Disposal Authorization',
    description: 'Asset Disposal Authorization (Kebenaran Pelupusan Aset)',
    framework: 'kewpa',
    category: 'disposal',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 16,
    component: null // To be implemented
  },
  'KEW.PA-21': {
    title: 'Asset Disposal Report',
    description: 'Asset Disposal Report (Laporan Pelupusan Aset)',
    framework: 'kewpa',
    category: 'disposal',
    complexity: 'high',
    estimatedTime: '25-30 minutes',
    requiredFields: 18,
    component: null // To be implemented
  },
  'KEW.PA-22': {
    title: 'Asset Write-off Application',
    description: 'Asset Write-off Application (Permohonan Hapus Kira Aset)',
    framework: 'kewpa',
    category: 'disposal',
    complexity: 'high',
    estimatedTime: '30-40 minutes',
    requiredFields: 22,
    component: null // To be implemented
  },
  'KEW.PA-23': {
    title: 'Asset Write-off Certificate',
    description: 'Asset Write-off Certificate (Sijil Hapus Kira Aset)',
    framework: 'kewpa',
    category: 'disposal',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 14,
    component: null // To be implemented
  },

  // KEW.PS Forms (Store Management)
  'KEW.PS-1': {
    title: 'Store Receipt Voucher',
    description: 'Store Receipt Voucher (Baucar Penerimaan Stor)',
    framework: 'kewps',
    category: 'receipt',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 14,
    component: KEWPSFormTemplates['KEW.PS-1']
  },
  'KEW.PS-2': {
    title: 'Store Issue Voucher',
    description: 'Store Issue Voucher (Baucar Pengeluaran Stor)',
    framework: 'kewps',
    category: 'issue',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 13,
    component: KEWPSFormTemplates['KEW.PS-2']
  },
  'KEW.PS-3': {
    title: 'Stock Register',
    description: 'Stock Register (Daftar Stok)',
    framework: 'kewps',
    category: 'register',
    complexity: 'high',
    estimatedTime: '25-30 minutes',
    requiredFields: 16,
    component: KEWPSFormTemplates['KEW.PS-3']
  },
  'KEW.PS-4': {
    title: 'Stock Movement Register',
    description: 'Stock Movement Register (Daftar Pergerakan Stok)',
    framework: 'kewps',
    category: 'register',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 15,
    component: null // To be implemented
  },
  'KEW.PS-5': {
    title: 'Stock Balance Report',
    description: 'Stock Balance Report (Laporan Baki Stok)',
    framework: 'kewps',
    category: 'register',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 12,
    component: null // To be implemented
  },
  'KEW.PS-7': {
    title: 'Store Requisition',
    description: 'Store Requisition (Permintaan Stor)',
    framework: 'kewps',
    category: 'requisition',
    complexity: 'low',
    estimatedTime: '10-15 minutes',
    requiredFields: 10,
    component: null // To be implemented
  },
  'KEW.PS-8': {
    title: 'Store Issue Authorization',
    description: 'Store Issue Authorization (Kebenaran Pengeluaran Stor)',
    framework: 'kewps',
    category: 'issue',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 12,
    component: null // To be implemented
  },
  'KEW.PS-9': {
    title: 'Store Issue Record',
    description: 'Store Issue Record (Rekod Pengeluaran Stor)',
    framework: 'kewps',
    category: 'issue',
    complexity: 'medium',
    estimatedTime: '20-25 minutes',
    requiredFields: 14,
    component: null // To be implemented
  },
  'KEW.PS-10': {
    title: 'Store Verification Schedule',
    description: 'Store Verification Schedule (Jadual Pengesahan Stor)',
    framework: 'kewps',
    category: 'verification',
    complexity: 'low',
    estimatedTime: '10-15 minutes',
    requiredFields: 8,
    component: null // To be implemented
  },
  'KEW.PS-11': {
    title: 'Store Physical Verification',
    description: 'Store Physical Verification (Pengesahan Fizikal Stor)',
    framework: 'kewps',
    category: 'verification',
    complexity: 'high',
    estimatedTime: '30-40 minutes',
    requiredFields: 20,
    component: null // To be implemented
  },
  'KEW.PS-12': {
    title: 'Store Verification Report',
    description: 'Store Verification Report (Laporan Pengesahan Stor)',
    framework: 'kewps',
    category: 'verification',
    complexity: 'high',
    estimatedTime: '25-30 minutes',
    requiredFields: 18,
    component: null // To be implemented
  },
  'KEW.PS-13': {
    title: 'Store Verification Certificate',
    description: 'Store Verification Certificate (Sijil Pengesahan Stor)',
    framework: 'kewps',
    category: 'verification',
    complexity: 'medium',
    estimatedTime: '15-20 minutes',
    requiredFields: 12,
    component: null // To be implemented
  }
};

export default function FormTemplateManager() {
  const [selectedFramework, setSelectedFramework] = useState<'all' | 'kewpa' | 'kewps'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedForm, setSelectedForm] = useState<string | null>(null);

  // Filter forms based on selections
  const filteredForms = Object.entries(ALL_FORM_TEMPLATES).filter(([key, form]) => {
    const matchesFramework = selectedFramework === 'all' || form.framework === selectedFramework;
    const matchesCategory = selectedCategory === 'all' || form.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      form.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      form.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      key.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFramework && matchesCategory && matchesSearch;
  });

  // Get unique categories
  const categories = Array.from(new Set(Object.values(ALL_FORM_TEMPLATES).map(form => form.category)));

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'low': return 'text-green-600 bg-green-50';
      case 'medium': return 'text-amber-600 bg-amber-50';
      case 'high': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getFrameworkIcon = (framework: string) => {
    switch (framework) {
      case 'kewpa': return <Building2 className="h-4 w-4" />;
      case 'kewps': return <Package className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'reception': return <Truck className="h-4 w-4" />;
      case 'registration': return <ClipboardCheck className="h-4 w-4" />;
      case 'register': return <BarChart3 className="h-4 w-4" />;
      case 'movement': return <Settings className="h-4 w-4" />;
      case 'inspection': return <Eye className="h-4 w-4" />;
      case 'maintenance': return <Settings className="h-4 w-4" />;
      case 'disposal': return <AlertTriangle className="h-4 w-4" />;
      case 'receipt': return <Download className="h-4 w-4" />;
      case 'issue': return <Upload className="h-4 w-4" />;
      case 'requisition': return <FileText className="h-4 w-4" />;
      case 'verification': return <Shield className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  // Render selected form
  if (selectedForm && ALL_FORM_TEMPLATES[selectedForm]) {
    const formTemplate = ALL_FORM_TEMPLATES[selectedForm];
    const FormComponent = formTemplate.component;
    
    if (FormComponent) {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <ModernButton
              variant="outline"
              onClick={() => setSelectedForm(null)}
            >
              ← Back to Form Templates
            </ModernButton>
            <ModernBadge variant={formTemplate.framework as any}>
              {selectedForm}
            </ModernBadge>
          </div>
          <FormComponent 
            onSubmit={(data: any) => console.log('Form submitted:', data)}
            initialData={{}}
          />
        </div>
      );
    } else {
      return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <ModernButton
              variant="outline"
              onClick={() => setSelectedForm(null)}
            >
              ← Back to Form Templates
            </ModernButton>
            <ModernBadge variant={formTemplate.framework as any}>
              {selectedForm}
            </ModernBadge>
          </div>
          <ModernCard variant={formTemplate.framework as any}>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Clock className="h-8 w-8 text-gray-400" />
              </div>
              <CardTitle>{formTemplate.title}</CardTitle>
              <CardDescription>{formTemplate.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">This form template is currently under development.</p>
              <p className="text-sm text-gray-500">
                Estimated completion time: {formTemplate.estimatedTime} | 
                Required fields: {formTemplate.requiredFields}
              </p>
              <div className="flex gap-2 justify-center">
                <Button variant="outline">Request Priority Development</Button>
                <Button variant="outline">Get Notified When Ready</Button>
              </div>
            </CardContent>
          </ModernCard>
        </div>
      );
    }
  }

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Government Form Templates"
        subtitle="Complete collection of KEW.PA and KEW.PS compliance forms"
        badges={[
          { text: "KEW.PA", variant: "kewpa" },
          { text: "KEW.PS", variant: "kewps" },
          { text: `${Object.keys(ALL_FORM_TEMPLATES).length} Forms`, variant: "info" }
        ]}
      />

      {/* Search and Filters */}
      <ModernCard>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Search & Filter Forms
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search Forms</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Search by name, code, or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="framework">Framework</Label>
              <Select value={selectedFramework} onValueChange={(value: any) => setSelectedFramework(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Frameworks</SelectItem>
                  <SelectItem value="kewpa">KEW.PA (Assets)</SelectItem>
                  <SelectItem value="kewps">KEW.PS (Store)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Quick Actions</Label>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-1" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-1" />
                  Import
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </ModernCard>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredForms.length} of {Object.keys(ALL_FORM_TEMPLATES).length} forms
        </p>
        <div className="flex gap-2">
          <ModernBadge variant="kewpa">
            {Object.values(ALL_FORM_TEMPLATES).filter(f => f.framework === 'kewpa').length} KEW.PA
          </ModernBadge>
          <ModernBadge variant="kewps">
            {Object.values(ALL_FORM_TEMPLATES).filter(f => f.framework === 'kewps').length} KEW.PS
          </ModernBadge>
        </div>
      </div>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForms.map(([formKey, formData]) => (
          <ModernCard 
            key={formKey} 
            variant={formData.framework as any}
            interactive
            onClick={() => setSelectedForm(formKey)}
          >
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <ModernBadge variant={formData.framework as any} size="sm">
                  {formKey}
                </ModernBadge>
                <div className="flex items-center gap-1">
                  {getFrameworkIcon(formData.framework)}
                  {getCategoryIcon(formData.category)}
                </div>
              </div>
              <CardTitle className="text-lg">{formData.title}</CardTitle>
              <CardDescription className="text-sm">{formData.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Complexity</span>
                <Badge className={getComplexityColor(formData.complexity)}>
                  {formData.complexity}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Est. Time</span>
                <span className="font-medium">{formData.estimatedTime}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Fields</span>
                <span className="font-medium">{formData.requiredFields} required</span>
              </div>
              <div className="flex gap-2 pt-2">
                {formData.component ? (
                  <>
                    <ModernButton variant={formData.framework as any} size="sm" className="flex-1">
                      <Edit className="h-3 w-3 mr-1" />
                      Open Form
                    </ModernButton>
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3" />
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="outline" size="sm" className="flex-1" disabled>
                      <Clock className="h-3 w-3 mr-1" />
                      Coming Soon
                    </Button>
                    <Button variant="outline" size="sm">
                      <Copy className="h-3 w-3" />
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </ModernCard>
        ))}
      </div>

      {filteredForms.length === 0 && (
        <ModernCard>
          <CardContent className="text-center py-12">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No forms found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters.</p>
          </CardContent>
        </ModernCard>
      )}
    </div>
  );
}