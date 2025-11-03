
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useToast } from "@/hooks/use-toast";
import { 
  FileText, 
  Package, 
  ClipboardCheck, 
  Search, 
  Settings, 
  Trash2,
  Download,
  Print,
  Save
} from 'lucide-react';

interface KEWFormData {
  formType: string;
  assetId?: string;
  stockId?: string;
  data: Record<string, any>;
  generatedBy: string;
  generatedAt: string;
  approvalStatus: 'draft' | 'pending' | 'approved' | 'rejected';
}

interface KEWFormGeneratorProps {
  formType: 'KEW.PA' | 'KEW.PS' | 'KEW.AH';
  onFormSubmit?: (data: KEWFormData) => void;
}

export const KEWFormGenerator: React.FC<KEWFormGeneratorProps> = ({ 
  formType, 
  onFormSubmit 
}) => {
  const [selectedForm, setSelectedForm] = useState<string>('');
  const [formData, setFormData] = useState<KEWFormData>({
    formType: '',
    data: {},
    generatedBy: 'System User',
    generatedAt: new Date().toISOString(),
    approvalStatus: 'draft'
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Define available forms for each category
  const availableForms = {
    'KEW.PA': [
      { id: 'KEW.PA-1', title: 'Borang Penerimaan Aset Alih', icon: <Package className="h-4 w-4" /> },
      { id: 'KEW.PA-2', title: 'Borang Pemeriksaan Aset Alih', icon: <Search className="h-4 w-4" /> },
      { id: 'KEW.PA-3', title: 'Daftar Harta Modal', icon: <ClipboardCheck className="h-4 w-4" /> },
      { id: 'KEW.PA-4', title: 'Daftar Aset Alih Bernilai Rendah', icon: <ClipboardCheck className="h-4 w-4" /> },
      { id: 'KEW.PA-7', title: 'Borang Pergerakan Aset Alih', icon: <FileText className="h-4 w-4" /> },
      { id: 'KEW.PA-11', title: 'Laporan Pemeriksaan Inventori', icon: <Search className="h-4 w-4" /> },
      { id: 'KEW.PA-14', title: 'Kad Penyelenggaraan Aset Alih', icon: <Settings className="h-4 w-4" /> },
      { id: 'KEW.PA-15', title: 'Borang Work Order', icon: <Settings className="h-4 w-4" /> },
      { id: 'KEW.PA-16', title: 'Borang Laporan Pelupusan Aset Alih', icon: <Trash2 className="h-4 w-4" /> },
    ],
    'KEW.PS': [
      { id: 'KEW.PS-1', title: 'Borang Terimaan Barang-Barang', icon: <Package className="h-4 w-4" /> },
      { id: 'KEW.PS-2', title: 'Borang Penolakan Barang-Barang', icon: <FileText className="h-4 w-4" /> },
      { id: 'KEW.PS-3', title: 'Kad Kawalan Stok', icon: <ClipboardCheck className="h-4 w-4" /> },
      { id: 'KEW.PS-10', title: 'Borang Verifikasi Stok', icon: <Search className="h-4 w-4" /> },
      { id: 'KEW.PS-12', title: 'Sijil Verifikasi Stok', icon: <ClipboardCheck className="h-4 w-4" /> },
      { id: 'KEW.PS-14', title: 'Laporan Pelupusan Stok', icon: <Trash2 className="h-4 w-4" /> },
      { id: 'KEW.PS-20', title: 'Borang Pelupusan Stok (Advanced)', icon: <Trash2 className="h-4 w-4" /> },
    ],
    'KEW.AH': [
      { id: 'KEW.AH-1', title: 'Laporan Penerimaan Aset Hidup', icon: <Package className="h-4 w-4" /> },
      { id: 'KEW.AH-2', title: 'Daftar Harta Modal Hidup', icon: <ClipboardCheck className="h-4 w-4" /> },
      { id: 'KEW.AH-3', title: 'Daftar Aset Hidup Bukan Harta Modal', icon: <ClipboardCheck className="h-4 w-4" /> },
      { id: 'KEW.AH-32', title: 'Laporan Awal Kehilangan Aset Hidup', icon: <FileText className="h-4 w-4" /> },
      { id: 'KEW.AH-35', title: 'Sijil Hapus Kira Aset Hidup', icon: <Trash2 className="h-4 w-4" /> },
    ]
  };

  const handleFormGenerate = async () => {
    if (!selectedForm) {
      toast({
        title: "Error",
        description: "Sila pilih jenis borang yang hendak dijana"
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/forms/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          formType: selectedForm,
          data: formData.data
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate form');
      }

      const result = await response.json();

      toast({
        title: "Berjaya",
        description: `Borang ${selectedForm} telah dijana dengan berjaya`
      });

      if (onFormSubmit) {
        onFormSubmit({
          ...formData,
          formType: selectedForm
        });
      }

    } catch (error) {
      console.error('Error generating form:', error);
      toast({
        title: "Ralat",
        description: "Gagal menjana borang. Sila cuba lagi."
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePrintForm = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch(`/api/forms/download/${selectedForm}`, {
        method: 'GET',
      });

      if (!response.ok) {
        throw new Error('Failed to download PDF');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = `${selectedForm}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);

      toast({
        title: "Berjaya",
        description: `PDF borang ${selectedForm} telah dimuat turun`
      });

    } catch (error) {
      console.error('Error downloading PDF:', error);
      toast({
        title: "Ralat",
        description: "Gagal memuat turun PDF. Sila cuba lagi."
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <FileText className="h-5 w-5" />
            Penjana Borang {formType} - G-Vet Asset & I-Stor
          </CardTitle>
          <CardDescription className="text-blue-700">
            Jana borang rasmi mengikut Tatacara Pengurusan Kerajaan Malaysia
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Form Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Pilih Jenis Borang</CardTitle>
          <CardDescription>
            Sila pilih borang {formType} yang hendak dijana
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableForms[formType]?.map((form) => (
              <Card 
                key={form.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  selectedForm === form.id ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-300'
                }`}
                onClick={() => setSelectedForm(form.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      selectedForm === form.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {form.icon}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{form.id}</div>
                      <div className="text-xs text-gray-600">{form.title}</div>
                    </div>
                  </div>
                  {selectedForm === form.id && (
                    <div className="mt-2">
                      <Badge variant="default" size="sm">Dipilih</Badge>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Form Data Entry */}
      {selectedForm && (
        <Card>
          <CardHeader>
            <CardTitle>Maklumat Borang {selectedForm}</CardTitle>
            <CardDescription>
              Isi maklumat yang diperlukan untuk borang {selectedForm}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="referenceNumber">Nombor Rujukan</Label>
                <Input
                  id="referenceNumber"
                  value={formData.data.referenceNumber || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    data: { ...formData.data, referenceNumber: e.target.value }
                  })}
                  placeholder="Contoh: REF/2025/001"
                />
              </div>
              <div>
                <Label htmlFor="department">Jabatan</Label>
                <Input
                  id="department"
                  value={formData.data.department || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    data: { ...formData.data, department: e.target.value }
                  })}
                  placeholder="Nama Jabatan"
                />
              </div>
              <div>
                <Label htmlFor="officer">Pegawai Bertanggungjawab</Label>
                <Input
                  id="officer"
                  value={formData.data.officer || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    data: { ...formData.data, officer: e.target.value }
                  })}
                  placeholder="Nama Pegawai"
                />
              </div>
              <div>
                <Label htmlFor="date">Tarikh</Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.data.date || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData({
                    ...formData,
                    data: { ...formData.data, date: e.target.value }
                  })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="remarks">Catatan</Label>
              <Textarea
                id="remarks"
                value={formData.data.remarks || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  data: { ...formData.data, remarks: e.target.value }
                })}
                placeholder="Catatan tambahan (jika ada)"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      {selectedForm && (
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={handleFormGenerate}
                disabled={loading}
                className="flex items-center gap-2"
              >
                <Save className="h-4 w-4" />
                {loading ? 'Menjana...' : 'Jana Borang'}
              </Button>
              <Button
                variant="outline"
                onClick={handlePrintForm}
                className="flex items-center gap-2"
              >
                <Print className="h-4 w-4" />
                Cetak
              </Button>
              <Button
                variant="outline"
                onClick={handleDownloadPDF}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Muat Turun PDF
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Compliance Footer */}
      <Card className="border-green-200 bg-green-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <ClipboardCheck className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-green-900">Pematuhan Penuh</h3>
              <p className="text-sm text-green-700">
                Semua borang yang dijana mematuhi sepenuhnya Tatacara Pengurusan Aset Alih Kerajaan (KEW.PA), 
                Tatacara Pengurusan Stor Kerajaan (KEW.PS), dan Tatacara Pengurusan Aset Hidup (KEW.AH) 
                mengikut Arahan Perbendaharaan Malaysia.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default KEWFormGenerator;
