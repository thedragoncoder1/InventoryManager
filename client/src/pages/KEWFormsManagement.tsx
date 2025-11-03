
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import KEWFormGenerator from '@/components/forms/KEWFormGenerator';
import { 
  FileText, 
  Package, 
  Search, 
  Settings, 
  Trash2,
  Plus,
  Filter,
  Download,
  Eye,
  CheckCircle,
  Clock,
  AlertTriangle,
  Building2
} from 'lucide-react';

interface KEWForm {
  id: string;
  formType: string;
  title: string;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  createdAt: string;
  createdBy: string;
  department: string;
  referenceNumber: string;
}

const KEWFormsManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'KEW.PA' | 'KEW.PS' | 'KEW.AH'>('KEW.PA');
  const [showGenerator, setShowGenerator] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  // Fetch forms data
  const { data: forms = [], isLoading, refetch } = useQuery({
    queryKey: ['/api/forms', activeTab, filterStatus, searchTerm],
    queryFn: async () => {
      const params = new URLSearchParams({
        category: activeTab,
        ...(filterStatus !== 'all' && { status: filterStatus }),
        ...(searchTerm && { search: searchTerm })
      });
      
      const response = await fetch(`/api/forms?${params}`);
      if (!response.ok) throw new Error('Failed to fetch forms');
      return response.json();
    }
  });

  // Mock statistics
  const stats = {
    'KEW.PA': {
      total: 156,
      pending: 12,
      approved: 128,
      draft: 16
    },
    'KEW.PS': {
      total: 89,
      pending: 8,
      approved: 73,
      draft: 8
    },
    'KEW.AH': {
      total: 24,
      pending: 2,
      approved: 20,
      draft: 2
    }
  };

  const handleFormGenerated = (formData: any) => {
    toast({
      title: "Berjaya",
      description: "Borang baru telah dijana dan disimpan"
    });
    refetch();
    setShowGenerator(false);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      draft: { variant: 'secondary' as const, icon: <Clock className="h-3 w-3" />, text: 'Draf' },
      pending: { variant: 'warning' as const, icon: <AlertTriangle className="h-3 w-3" />, text: 'Menunggu' },
      approved: { variant: 'success' as const, icon: <CheckCircle className="h-3 w-3" />, text: 'Lulus' },
      rejected: { variant: 'error' as const, icon: <AlertTriangle className="h-3 w-3" />, text: 'Ditolak' }
    };

    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge variant={config.variant} className="flex items-center gap-1">
        {config.icon}
        {config.text}
      </Badge>
    );
  };

  if (showGenerator) {
    return (
      <div className="container mx-auto py-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Penjana Borang KEW</h1>
            <p className="text-muted-foreground mt-2">
              Jana borang rasmi mengikut piawaian kerajaan Malaysia
            </p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setShowGenerator(false)}
          >
            Kembali ke Senarai
          </Button>
        </div>
        
        <KEWFormGenerator 
          formType={activeTab} 
          onFormSubmit={handleFormGenerated}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Pengurusan Borang KEW</h1>
          <p className="text-muted-foreground mt-2">
            Urus semua borang rasmi KEW.PA, KEW.PS dan KEW.AH
          </p>
        </div>
        <Button 
          onClick={() => setShowGenerator(true)}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Jana Borang Baru
        </Button>
      </div>

      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(stats).map(([category, stat]) => (
          <Card key={category} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                {category === 'KEW.PA' && <Building2 className="h-5 w-5 text-blue-600" />}
                {category === 'KEW.PS' && <Package className="h-5 w-5 text-green-600" />}
                {category === 'KEW.AH' && <Settings className="h-5 w-5 text-purple-600" />}
                {category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">{stat.total}</div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Lulus</span>
                  <span className="font-medium text-green-600">{stat.approved}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Menunggu</span>
                  <span className="font-medium text-amber-600">{stat.pending}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Draf</span>
                  <span className="font-medium text-gray-600">{stat.draft}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="KEW.PA" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            KEW.PA (Aset Alih)
          </TabsTrigger>
          <TabsTrigger value="KEW.PS" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            KEW.PS (Stor)
          </TabsTrigger>
          <TabsTrigger value="KEW.AH" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            KEW.AH (Aset Hidup)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="KEW.PA">
          <FormsTabContent 
            category="KEW.PA" 
            forms={forms}
            isLoading={isLoading}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            getStatusBadge={getStatusBadge}
          />
        </TabsContent>

        <TabsContent value="KEW.PS">
          <FormsTabContent 
            category="KEW.PS" 
            forms={forms}
            isLoading={isLoading}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            getStatusBadge={getStatusBadge}
          />
        </TabsContent>

        <TabsContent value="KEW.AH">
          <FormsTabContent 
            category="KEW.AH" 
            forms={forms}
            isLoading={isLoading}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            getStatusBadge={getStatusBadge}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

// Sub-component for forms table content
const FormsTabContent: React.FC<{
  category: string;
  forms: KEWForm[];
  isLoading: boolean;
  filterStatus: string;
  setFilterStatus: (value: string) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  getStatusBadge: (status: string) => JSX.Element;
}> = ({ 
  category, 
  forms, 
  isLoading, 
  filterStatus, 
  setFilterStatus,
  searchTerm,
  setSearchTerm,
  getStatusBadge 
}) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Senarai Borang {category}</CardTitle>
            <CardDescription>
              Urus borang {category} yang telah dijana
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Cari borang..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64"
            />
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua</SelectItem>
                <SelectItem value="draft">Draf</SelectItem>
                <SelectItem value="pending">Menunggu</SelectItem>
                <SelectItem value="approved">Lulus</SelectItem>
                <SelectItem value="rejected">Ditolak</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Memuat...</p>
          </div>
        ) : forms.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Tiada borang dijumpai</p>
          </div>
        ) : (
          <div className="space-y-4">
            {forms.map((form) => (
              <div
                key={form.id}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="font-medium">{form.formType}</div>
                      <div className="text-sm text-gray-600">{form.title}</div>
                      <div className="text-xs text-gray-500">
                        Rujukan: {form.referenceNumber}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm">{form.department}</div>
                      <div className="text-xs text-gray-500">{form.createdBy}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(form.createdAt).toLocaleDateString('ms-MY')}
                      </div>
                    </div>
                    {getStatusBadge(form.status)}
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default KEWFormsManagement;
