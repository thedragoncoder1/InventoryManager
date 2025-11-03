import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernHeader } from "@/components/shared/ModernHeader";
import { ModernButton } from "@/components/shared/ModernButton";
import { 
  FileText, 
  Plus, 
  Search, 
  Download, 
  Eye, 
  Edit, 
  Copy, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Package,
  Database,
  Truck,
  Settings,
  Users,
  Globe,
  QrCode,
  Printer,
  Share2,
  Calendar,
  Building2
} from "lucide-react";

interface GovernmentForm {
  id: string;
  code: string;
  title: string;
  description: string;
  framework: "kewpa" | "kewps" | "infot";
  category: "registration" | "inspection" | "maintenance" | "movement" | "receipt" | "issuance" | "verification" | "disposal";
  status: "active" | "draft" | "archived";
  version: string;
  lastModified: string;
  isOfficial: boolean;
  digitalSignature?: boolean;
}

interface FormSubmission {
  id: string;
  formCode: string;
  submittedBy: string;
  submittedDate: string;
  status: "pending" | "approved" | "rejected" | "processing";
  approver?: string;
  approvalDate?: string;
  reference: string;
}

export default function FormsIntegration() {
  const [activeTab, setActiveTab] = useState("templates");
  const [selectedFramework, setSelectedFramework] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const governmentForms: GovernmentForm[] = [
    // KEW.PA Forms (Asset Management)
    {
      id: "kewpa_1",
      code: "KEW.PA-1",
      title: "Daftar Penerimaan Aset Alih",
      description: "Form for receiving transferred assets",
      framework: "kewpa",
      category: "registration",
      status: "active",
      version: "2.1",
      lastModified: "2025-01-15",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_2",
      code: "KEW.PA-2",
      title: "Baucar Pembayaran Aset",
      description: "Asset payment voucher",
      framework: "kewpa",
      category: "registration",
      status: "active",
      version: "2.0",
      lastModified: "2025-01-10",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_3",
      code: "KEW.PA-3",
      title: "Daftar Aset Alih",
      description: "Asset transfer register",
      framework: "kewpa",
      category: "registration",
      status: "active",
      version: "1.9",
      lastModified: "2024-12-20",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_9",
      code: "KEW.PA-9",
      title: "Borang Permintaan Pemindahan Aset",
      description: "Asset movement request form",
      framework: "kewpa",
      category: "movement",
      status: "active",
      version: "1.8",
      lastModified: "2024-11-15",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_11",
      code: "KEW.PA-11",
      title: "Jadual Pemeriksaan Aset",
      description: "Asset inspection schedule",
      framework: "kewpa",
      category: "inspection",
      status: "active",
      version: "2.2",
      lastModified: "2025-02-01",
      isOfficial: true,
      digitalSignature: false
    },
    {
      id: "kewpa_12",
      code: "KEW.PA-12",
      title: "Borang Pemeriksaan Aset",
      description: "Asset inspection form",
      framework: "kewpa",
      category: "inspection",
      status: "active",
      version: "2.1",
      lastModified: "2025-01-20",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_13",
      code: "KEW.PA-13",
      title: "Laporan Pemeriksaan Aset",
      description: "Asset inspection report",
      framework: "kewpa",
      category: "inspection",
      status: "active",
      version: "1.7",
      lastModified: "2024-10-30",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_14",
      code: "KEW.PA-14",
      title: "Jadual Penyelenggaraan Aset",
      description: "Asset maintenance schedule",
      framework: "kewpa",
      category: "maintenance",
      status: "active",
      version: "1.6",
      lastModified: "2024-09-15",
      isOfficial: true,
      digitalSignature: false
    },
    {
      id: "kewpa_15",
      code: "KEW.PA-15",
      title: "Borang Penyelenggaraan Aset",
      description: "Asset maintenance form",
      framework: "kewpa",
      category: "maintenance",
      status: "active",
      version: "1.8",
      lastModified: "2024-11-10",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewpa_16",
      code: "KEW.PA-16",
      title: "Laporan Penyelenggaraan Aset",
      description: "Asset maintenance report",
      framework: "kewpa",
      category: "maintenance",
      status: "active",
      version: "1.5",
      lastModified: "2024-08-20",
      isOfficial: true,
      digitalSignature: true
    },

    // KEW.PS Forms (Store Management)
    {
      id: "kewps_1",
      code: "KEW.PS-1",
      title: "Borang Penerimaan Stor",
      description: "Store receipt form",
      framework: "kewps",
      category: "receipt",
      status: "active",
      version: "3.0",
      lastModified: "2025-02-15",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewps_2",
      code: "KEW.PS-2",
      title: "Resit Penerimaan Stor",
      description: "Store receipt acknowledgment",
      framework: "kewps",
      category: "receipt",
      status: "active",
      version: "2.8",
      lastModified: "2025-01-25",
      isOfficial: true,
      digitalSignature: false
    },
    {
      id: "kewps_3",
      code: "KEW.PS-3",
      title: "Daftar Stok Harian",
      description: "Daily stock register",
      framework: "kewps",
      category: "verification",
      status: "active",
      version: "2.3",
      lastModified: "2024-12-10",
      isOfficial: true,
      digitalSignature: false
    },
    {
      id: "kewps_4",
      code: "KEW.PS-4",
      title: "Daftar Stok Bulanan",
      description: "Monthly stock register",
      framework: "kewps",
      category: "verification",
      status: "active",
      version: "2.4",
      lastModified: "2025-01-05",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewps_5",
      code: "KEW.PS-5",
      title: "Daftar Stok Tahunan",
      description: "Annual stock register",
      framework: "kewps",
      category: "verification",
      status: "active",
      version: "2.2",
      lastModified: "2024-11-30",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewps_7",
      code: "KEW.PS-7",
      title: "Permintaan Bekalan Stor",
      description: "Store supply request",
      framework: "kewps",
      category: "issuance",
      status: "active",
      version: "1.9",
      lastModified: "2024-10-15",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewps_8",
      code: "KEW.PS-8",
      title: "Borang Pengeluaran Stor",
      description: "Store issuance form",
      framework: "kewps",
      category: "issuance",
      status: "active",
      version: "2.0",
      lastModified: "2024-12-01",
      isOfficial: true,
      digitalSignature: true
    },
    {
      id: "kewps_9",
      code: "KEW.PS-9",
      title: "Resit Pengeluaran Stor",
      description: "Store issuance receipt",
      framework: "kewps",
      category: "issuance",
      status: "active",
      version: "1.7",
      lastModified: "2024-09-10",
      isOfficial: true,
      digitalSignature: false
    },
    {
      id: "kewps_10",
      code: "KEW.PS-10",
      title: "Borang Semakan Stor",
      description: "Store verification form",
      framework: "kewps",
      category: "verification",
      status: "active",
      version: "2.1",
      lastModified: "2025-01-12",
      isOfficial: true,
      digitalSignature: true
    },

    // Info-T Integration Forms
    {
      id: "infot_1",
      code: "IT-001",
      title: "Borang Integrasi Sistem",
      description: "System integration configuration form",
      framework: "infot",
      category: "registration",
      status: "active",
      version: "1.0",
      lastModified: "2025-02-20",
      isOfficial: false,
      digitalSignature: false
    },
    {
      id: "infot_2",
      code: "IT-002",
      title: "Laporan Sinkronisasi Data",
      description: "Data synchronization report",
      framework: "infot",
      category: "verification",
      status: "active",
      version: "1.1",
      lastModified: "2025-02-18",
      isOfficial: false,
      digitalSignature: false
    }
  ];

  const formSubmissions: FormSubmission[] = [
    {
      id: "sub_001",
      formCode: "KEW.PA-1",
      submittedBy: "Ahmad Ali",
      submittedDate: "2025-07-07",
      status: "pending",
      reference: "PA/2025/001"
    },
    {
      id: "sub_002",
      formCode: "KEW.PS-1",
      submittedBy: "Siti Nurhaliza",
      submittedDate: "2025-07-06",
      status: "approved",
      approver: "Muhammad Farid",
      approvalDate: "2025-07-07",
      reference: "PS/2025/015"
    },
    {
      id: "sub_003",
      formCode: "KEW.PA-12",
      submittedBy: "Fatimah Hassan",
      submittedDate: "2025-07-05",
      status: "processing",
      reference: "PA/2025/045"
    }
  ];

  const getFrameworkColor = (framework: string) => {
    switch (framework) {
      case "kewpa": return "text-blue-600 bg-blue-50 border-blue-200";
      case "kewps": return "text-green-600 bg-green-50 border-green-200";
      case "infot": return "text-amber-600 bg-amber-50 border-amber-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-green-600 bg-green-50 border-green-200";
      case "draft": return "text-amber-600 bg-amber-50 border-amber-200";
      case "archived": return "text-gray-600 bg-gray-50 border-gray-200";
      case "approved": return "text-green-600 bg-green-50 border-green-200";
      case "pending": return "text-amber-600 bg-amber-50 border-amber-200";
      case "rejected": return "text-red-600 bg-red-50 border-red-200";
      case "processing": return "text-blue-600 bg-blue-50 border-blue-200";
      default: return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "registration": return <Package className="h-4 w-4" />;
      case "inspection": return <Eye className="h-4 w-4" />;
      case "maintenance": return <Settings className="h-4 w-4" />;
      case "movement": return <Truck className="h-4 w-4" />;
      case "receipt": return <Database className="h-4 w-4" />;
      case "issuance": return <Share2 className="h-4 w-4" />;
      case "verification": return <CheckCircle className="h-4 w-4" />;
      case "disposal": return <AlertTriangle className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const filteredForms = governmentForms.filter(form => {
    const matchesFramework = selectedFramework === "all" || form.framework === selectedFramework;
    const matchesCategory = selectedCategory === "all" || form.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
      form.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      form.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      form.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFramework && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <ModernHeader
        title="Forms & Integration"
        subtitle="Government forms library and workflow integration system"
        badges={[
          { text: "34 Official Forms", variant: "success" },
          { text: "KEW.PA/KEW.PS", variant: "info" },
          { text: "Digital Signatures", variant: "warning" }
        ]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="templates">Form Templates</TabsTrigger>
          <TabsTrigger value="submissions">Submissions</TabsTrigger>
          <TabsTrigger value="workflow">Workflow</TabsTrigger>
          <TabsTrigger value="integration">Integration</TabsTrigger>
          <TabsTrigger value="archive">Archive</TabsTrigger>
        </TabsList>

        {/* Form Templates */}
        <TabsContent value="templates" className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input 
                  placeholder="Search forms..." 
                  className="pl-10 w-64"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <Select value={selectedFramework} onValueChange={setSelectedFramework}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Frameworks</SelectItem>
                  <SelectItem value="kewpa">KEW.PA</SelectItem>
                  <SelectItem value="kewps">KEW.PS</SelectItem>
                  <SelectItem value="infot">Info-T</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="registration">Registration</SelectItem>
                  <SelectItem value="inspection">Inspection</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="movement">Movement</SelectItem>
                  <SelectItem value="receipt">Receipt</SelectItem>
                  <SelectItem value="issuance">Issuance</SelectItem>
                  <SelectItem value="verification">Verification</SelectItem>
                  <SelectItem value="disposal">Disposal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <ModernButton>
              <Plus className="h-4 w-4 mr-2" />
              Create Custom Form
            </ModernButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredForms.map((form) => (
              <ModernCard key={form.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(form.category)}
                      <Badge className={getFrameworkColor(form.framework)} size="sm">
                        {form.framework.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      {form.isOfficial && (
                        <Badge variant="destructive" size="sm">Official</Badge>
                      )}
                      {form.digitalSignature && (
                        <Badge variant="outline" size="sm">Digital</Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-bold text-gray-900">{form.code}</CardTitle>
                    <Badge className={getStatusColor(form.status)} size="sm">
                      {form.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <h4 className="font-medium text-sm mb-2">{form.title}</h4>
                  <p className="text-sm text-gray-600 mb-4">{form.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Version {form.version}</span>
                      <span>Modified: {form.lastModified}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <span className="capitalize">{form.category}</span>
                      <span>•</span>
                      <span>{form.framework.toUpperCase()} Framework</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <ModernButton size="sm" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      View
                    </ModernButton>
                    <Button variant="outline" size="sm">
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </ModernCard>
            ))}
          </div>
        </TabsContent>

        {/* Form Submissions */}
        <TabsContent value="submissions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-600" />
                  Pending Approvals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-600">
                  {formSubmissions.filter(s => s.status === 'pending').length}
                </div>
                <p className="text-xs text-gray-500">Awaiting review</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Approved Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {formSubmissions.filter(s => s.status === 'approved').length}
                </div>
                <p className="text-xs text-gray-500">Completed forms</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Settings className="h-4 w-4 text-blue-600" />
                  Processing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">
                  {formSubmissions.filter(s => s.status === 'processing').length}
                </div>
                <p className="text-xs text-gray-500">Under review</p>
              </CardContent>
            </ModernCard>

            <ModernCard>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4 text-purple-600" />
                  Total Submissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{formSubmissions.length}</div>
                <p className="text-xs text-gray-500">This month</p>
              </CardContent>
            </ModernCard>
          </div>

          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Form Submissions
              </CardTitle>
              <CardDescription>Track form submissions and approval status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {formSubmissions.map((submission) => (
                  <div key={submission.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <FileText className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{submission.formCode}</h4>
                        <p className="text-sm text-gray-600">
                          Submitted by {submission.submittedBy} on {submission.submittedDate}
                        </p>
                        <p className="text-xs text-gray-500">Reference: {submission.reference}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={getStatusColor(submission.status)} size="sm">
                        {submission.status}
                      </Badge>
                      <div className="flex gap-1">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Workflow Management */}
        <TabsContent value="workflow" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Workflow Configuration
              </CardTitle>
              <CardDescription>Configure approval workflows and automation rules</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-medium text-blue-900">Approval Workflow</h4>
                  <p className="text-sm text-blue-700 mt-2">
                    Configure multi-level approval processes for government forms with automatic routing 
                    based on form type, value thresholds, and organizational hierarchy.
                  </p>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between p-2 bg-white rounded border">
                      <span className="text-sm">KEW.PA Forms (≥RM10,000)</span>
                      <Badge variant="outline" size="sm">Department Head → Finance → Director</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white rounded border">
                      <span className="text-sm">KEW.PS Forms (≥RM5,000)</span>
                      <Badge variant="outline" size="sm">Store Keeper → Manager</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-white rounded border">
                      <span className="text-sm">Standard Forms</span>
                      <Badge variant="outline" size="sm">Direct Supervisor</Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-medium text-green-900">Automation Rules</h4>
                  <p className="text-sm text-green-700 mt-2">
                    Automated processes for routine form handling, notifications, and data integration.
                  </p>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 bg-white rounded border">
                      <h5 className="font-medium text-sm">Auto-notification</h5>
                      <p className="text-xs text-gray-600">Email alerts for pending approvals</p>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <h5 className="font-medium text-sm">Data Sync</h5>
                      <p className="text-xs text-gray-600">Automatic data updates to registers</p>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <h5 className="font-medium text-sm">Compliance Check</h5>
                      <p className="text-xs text-gray-600">Validate against government standards</p>
                    </div>
                    <div className="p-3 bg-white rounded border">
                      <h5 className="font-medium text-sm">Archive Management</h5>
                      <p className="text-xs text-gray-600">Auto-archive completed forms</p>
                    </div>
                  </div>
                </div>

                <ModernButton>
                  <Settings className="h-4 w-4 mr-2" />
                  Configure Workflows
                </ModernButton>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* System Integration */}
        <TabsContent value="integration" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                System Integration
              </CardTitle>
              <CardDescription>Connect with external government systems and databases</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <h4 className="font-medium text-amber-900">Info-T Integration Status</h4>
                  <p className="text-sm text-amber-700 mt-2">
                    Real-time synchronization with Info-T Aset and iStor systems for seamless data flow.
                  </p>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Info-T Aset Connection</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Connected
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">iStor Integration</span>
                      <Badge className="text-green-600 bg-green-50 border-green-200" size="sm">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Active
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Government Portal</span>
                      <Badge className="text-amber-600 bg-amber-50 border-amber-200" size="sm">
                        <Clock className="h-3 w-3 mr-1" />
                        Pending
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3">External Integrations</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">JPA (Jabatan Perkhidmatan Awam)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Database className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Sistem Maklumat Aset Nasional</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-purple-600" />
                        <span className="text-sm">Portal Rasmi Kerajaan</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-3">Data Exchange</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Forms Synchronized</span>
                        <span className="font-medium">1,247</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Last Sync</span>
                        <span className="font-medium">2 min ago</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Sync Status</span>
                        <Badge className="text-green-600 bg-green-50" size="sm">Active</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <ModernButton>
                    <Settings className="h-4 w-4 mr-2" />
                    Configure Integration
                  </ModernButton>
                  <Button variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    View Sync Logs
                  </Button>
                  <Button variant="outline">
                    <QrCode className="h-4 w-4 mr-2" />
                    API Documentation
                  </Button>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>

        {/* Archive */}
        <TabsContent value="archive" className="space-y-6">
          <ModernCard>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Form Archive
              </CardTitle>
              <CardDescription>Access archived forms and historical versions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-8 bg-gray-50 border rounded-lg text-center">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Form Archive</h3>
                <p className="text-gray-600">
                  Archived forms and historical versions will be displayed here with secure access controls
                  and audit trail maintenance for government compliance requirements.
                </p>
                <div className="mt-6 flex gap-4 justify-center">
                  <Button variant="outline">
                    <Search className="h-4 w-4 mr-2" />
                    Search Archives
                  </Button>
                  <Button variant="outline">
                    <Calendar className="h-4 w-4 mr-2" />
                    Browse by Date
                  </Button>
                </div>
              </div>
            </CardContent>
          </ModernCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}