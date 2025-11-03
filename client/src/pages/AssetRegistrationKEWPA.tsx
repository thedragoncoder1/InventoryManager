import React, { useState } from 'react';
import { useNavigate } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Calendar, FileText, Package, User, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface AssetFormData {
  // Form Type Selection
  formType: 'KEW.PA-1' | 'KEW.PA-2' | 'KEW.PA-3' | 'KEW.PA-4' | 'KEW.PA-7' | 'KEW.PA-14' | 'KEW.PA-15' | 'KEW.PA-16';
  
  // National Classification (Kod Klasifikasi Nasional)
  nationalCode: string;
  category: string;
  subCategory: string;
  assetType: string;

  // Asset Details (Butiran Aset)
  brand: string;
  model: string;
  manufacturer: string;
  manufacturingCountry: string;

  // Technical Details (Butiran Teknikal)
  engineType: string;
  engineNumber: string;
  chassisNumber: string;
  serialNumber: string;
  vehicleRegistrationNumber: string;

  // Financial Information (Maklumat Kewangan)
  originalAcquisitionPrice: string;
  acquisitionDate: string;
  receivedDate: string;

  // Purchase Details (Butiran Pembelian)
  governmentOrderNumber: string;
  governmentOrderDate: string;
  contractNumber: string;
  warrantyPeriod: string;

  // Supplier Information (Maklumat Pembekal)
  supplierName: string;
  supplierAddress: string;

  // Specifications (Spesifikasi)
  specifications: string;
  notes: string;

  // Department Head Approval (Kelulusan Ketua Jabatan)
  departmentHeadName: string;
  departmentHeadPosition: string;
  approvalDate: string;

  // Components (if any) - for KEW.PA-3 only
  components: Array<{
    componentType: string;
    brand: string;
    model: string;
    cost: string;
    warrantyPeriod: string;
    componentStatus: string;
  }>;
}

const AssetRegistrationKEWPA: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [assetValue, setAssetValue] = useState<number>(0);
  const [isFixedAsset, setIsFixedAsset] = useState<boolean>(true);

  const [formData, setFormData] = useState<AssetFormData>({
    nationalCode: '',
    category: '',
    subCategory: '',
    assetType: '',
    brand: '',
    model: '',
    manufacturer: '',
    manufacturingCountry: 'Malaysia',
    engineType: '',
    engineNumber: '',
    chassisNumber: '',
    serialNumber: '',
    vehicleRegistrationNumber: '',
    originalAcquisitionPrice: '',
    acquisitionDate: '',
    receivedDate: new Date().toISOString().split('T')[0],
    governmentOrderNumber: '',
    governmentOrderDate: '',
    contractNumber: '',
    warrantyPeriod: '',
    supplierName: '',
    supplierAddress: '',
    specifications: '',
    notes: '',
    departmentHeadName: '',
    departmentHeadPosition: '',
    approvalDate: new Date().toISOString().split('T')[0],
    components: []
  });

  const handleInputChange = (field: keyof AssetFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Determine if this is a Fixed Asset (≥ RM2,000) or Low Value Asset (< RM2,000)
    if (field === 'originalAcquisitionPrice') {
      const price = parseFloat(value) || 0;
      setAssetValue(price);
      setIsFixedAsset(price >= 2000);
    }
  };

  const addComponent = () => {
    setFormData(prev => ({
      ...prev,
      components: [
        ...prev.components,
        {
          componentType: '',
          brand: '',
          model: '',
          cost: '',
          warrantyPeriod: '',
          componentStatus: 'original'
        }
      ]
    }));
  };

  const updateComponent = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      components: prev.components.map((comp, i) => 
        i === index ? { ...comp, [field]: value } : comp
      )
    }));
  };

  const removeComponent = (index: number) => {
    setFormData(prev => ({
      ...prev,
      components: prev.components.filter((_, i) => i !== index)
    }));
  };

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validate required fields according to KEW.PA standards
      const requiredFields = [
        'nationalCode', 'category', 'assetType', 'originalAcquisitionPrice',
        'acquisitionDate', 'receivedDate', 'supplierName', 'departmentHeadName',
        'departmentHeadPosition'
      ];

      const missingFields = requiredFields.filter(field => !formData[field as keyof AssetFormData]);

      if (missingFields.length > 0) {
        toast({
          title: "Error",
          description: `Sila isi medan yang diperlukan: ${missingFields.join(', ')}`
        });
        setLoading(false);
        return;
      }

      // Determine endpoint based on asset value (KEW.PA standard: RM2,000 threshold)
      const endpoint = isFixedAsset ? '/api/fixed-assets' : '/api/low-value-assets';
      const formType = isFixedAsset ? 'KEW.PA-3' : 'KEW.PA-4';

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
        },
        body: JSON.stringify({
          ...formData,
          originalAcquisitionPrice: parseFloat(formData.originalAcquisitionPrice),
          currentValue: parseFloat(formData.originalAcquisitionPrice), // Initial value same as acquisition price
          condition: 'good',
          status: 'active'
        })
      });

      if (!response.ok) {
        throw new Error(`Gagal mendaftarkan aset: ${response.statusText}`);
      }

      const result = await response.json();

      toast({
        title: "Success",
        description: `Aset berjaya didaftarkan dengan nombor ${result.registrationNumber} menggunakan borang ${formType}`
      });

      // Navigate to asset details
      if (isFixedAsset) {
        navigate(`/assets/${result.id}?type=fixed`);
      } else {
        navigate(`/assets/${result.id}?type=low-value`);
      }

    } catch (error) {
      console.error('Error registering asset:', error);
      toast({
        title: "Error",
        description: 'Gagal mendaftarkan aset. Sila cuba lagi.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Pendaftaran Aset Kerajaan</h1>
          <p className="text-muted-foreground mt-2">
            Daftar aset mengikut Tatacara Pengurusan Aset Kerajaan (KEW.PA)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isFixedAsset ? "default" : "secondary"} className="text-sm">
            {isFixedAsset ? "Harta Modal (KEW.PA-3)" : "Aset Alih Bernilai Rendah (KEW.PA-4)"}
          </Badge>
          <Badge variant="outline" className="text-sm">
            RM {assetValue.toLocaleString('ms-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Badge>
        </div>
      </div>

      {/* Compliance Notice */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900">Pematuhan KEW.PA</h3>
              <p className="text-sm text-blue-700">
                Borang ini mematuhi sepenuhnya Tatacara Pengurusan Aset Alih Kerajaan mengikut 
                Arahan Perbendaharaan Malaysia. Semua medan yang bertanda * adalah wajib diisi.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* National Classification Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Kod Klasifikasi Nasional
            </CardTitle>
            <CardDescription>
              Klasifikasi aset mengikut kod nasional yang ditetapkan oleh Kerajaan Malaysia
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="nationalCode">Kod Nasional *</Label>
              <Input
                id="nationalCode"
                value={formData.nationalCode}
                onChange={(e) => handleInputChange('nationalCode', e.target.value)}
                placeholder="Contoh: 05.01.001"
                required
              />
              <p className="text-xs text-muted-foreground mt-1">
                Rujuk Pusat Rujukan Maklumat SPPA untuk kod yang betul
              </p>
            </div>
            <div>
              <Label htmlFor="category">Kategori *</Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kategori aset" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="peralatan-ict">Peralatan dan Kelengkapan ICT</SelectItem>
                  <SelectItem value="kenderaan">Kenderaan</SelectItem>
                  <SelectItem value="perabot">Perabot dan Kelengkapan</SelectItem>
                  <SelectItem value="jentera">Jentera dan Alat</SelectItem>
                  <SelectItem value="bangunan">Bangunan dan Infrastruktur</SelectItem>
                  <SelectItem value="perubatan">Peralatan Perubatan</SelectItem>
                  <SelectItem value="keselamatan">Peralatan Keselamatan</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="subCategory">Sub Kategori</Label>
              <Input
                id="subCategory"
                value={formData.subCategory}
                onChange={(e) => handleInputChange('subCategory', e.target.value)}
                placeholder="Contoh: Komputer Peribadi"
              />
            </div>
            <div>
              <Label htmlFor="assetType">Jenis Aset *</Label>
              <Input
                id="assetType"
                value={formData.assetType}
                onChange={(e) => handleInputChange('assetType', e.target.value)}
                placeholder="Contoh: Komputer Meja Dell OptiPlex"
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Asset Details Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Butiran Aset
            </CardTitle>
            <CardDescription>
              Maklumat terperinci mengenai aset yang didaftarkan
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="brand">Jenama</Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => handleInputChange('brand', e.target.value)}
                placeholder="Contoh: Dell, HP, Toyota"
              />
            </div>
            <div>
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => handleInputChange('model', e.target.value)}
                placeholder="Contoh: OptiPlex 7090, ProBook 450"
              />
            </div>
            <div>
              <Label htmlFor="manufacturer">Pengilang</Label>
              <Input
                id="manufacturer"
                value={formData.manufacturer}
                onChange={(e) => handleInputChange('manufacturer', e.target.value)}
                placeholder="Nama syarikat pengilang"
              />
            </div>
            <div>
              <Label htmlFor="manufacturingCountry">Negara Pembuatan</Label>
              <Input
                id="manufacturingCountry"
                value={formData.manufacturingCountry}
                onChange={(e) => handleInputChange('manufacturingCountry', e.target.value)}
                placeholder="Malaysia"
              />
            </div>
            <div>
              <Label htmlFor="serialNumber">Nombor Siri Pembuat</Label>
              <Input
                id="serialNumber"
                value={formData.serialNumber}
                onChange={(e) => handleInputChange('serialNumber', e.target.value)}
                placeholder="Nombor siri dari pengilang"
              />
            </div>
            <div>
              <Label htmlFor="vehicleRegistrationNumber">Nombor Pendaftaran Kenderaan</Label>
              <Input
                id="vehicleRegistrationNumber"
                value={formData.vehicleRegistrationNumber}
                onChange={(e) => handleInputChange('vehicleRegistrationNumber', e.target.value)}
                placeholder="WYT 3721 (jika berkaitan)"
              />
            </div>
          </CardContent>
        </Card>

        {/* Technical Details Section */}
        <Card>
          <CardHeader>
            <CardTitle>Butiran Teknikal</CardTitle>
            <CardDescription>
              Isi hanya jika berkaitan (kenderaan, jentera, peralatan teknikal)
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="engineType">Jenis Enjin</Label>
              <Input
                id="engineType"
                value={formData.engineType}
                onChange={(e) => handleInputChange('engineType', e.target.value)}
                placeholder="Contoh: Petrol, Diesel, Elektrik"
              />
            </div>
            <div>
              <Label htmlFor="engineNumber">Nombor Enjin</Label>
              <Input
                id="engineNumber"
                value={formData.engineNumber}
                onChange={(e) => handleInputChange('engineNumber', e.target.value)}
                placeholder="Nombor enjin dari pengilang"
              />
            </div>
            <div>
              <Label htmlFor="chassisNumber">Nombor Casis</Label>
              <Input
                id="chassisNumber"
                value={formData.chassisNumber}
                onChange={(e) => handleInputChange('chassisNumber', e.target.value)}
                placeholder="Nombor casis kenderaan"
              />
            </div>
          </CardContent>
        </Card>

        {/* Financial Information Section */}
        <Card className="border-yellow-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Maklumat Kewangan
            </CardTitle>
            <CardDescription>
              Maklumat harga dan tarikh perolehan aset
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="originalAcquisitionPrice">Harga Perolehan Asal (RM) *</Label>
              <Input
                id="originalAcquisitionPrice"
                type="number"
                step="0.01"
                min="0"
                value={formData.originalAcquisitionPrice}
                onChange={(e) => handleInputChange('originalAcquisitionPrice', e.target.value)}
                placeholder="0.00"
                required
              />
              <div className="flex items-center gap-2 mt-1">
                <AlertCircle className="h-4 w-4 text-blue-500" />
                <p className="text-xs text-blue-600">
                  ≥ RM2,000: Harta Modal (KEW.PA-3) | &lt; RM2,000: Bernilai Rendah (KEW.PA-4)
                </p>
              </div>
            </div>
            <div>
              <Label htmlFor="acquisitionDate">Tarikh Perolehan *</Label>
              <Input
                id="acquisitionDate"
                type="date"
                value={formData.acquisitionDate}
                onChange={(e) => handleInputChange('acquisitionDate', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="receivedDate">Tarikh Diterima *</Label>
              <Input
                id="receivedDate"
                type="date"
                value={formData.receivedDate}
                onChange={(e) => handleInputChange('receivedDate', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="warrantyPeriod">Tempoh Jaminan</Label>
              <Input
                id="warrantyPeriod"
                value={formData.warrantyPeriod}
                onChange={(e) => handleInputChange('warrantyPeriod', e.target.value)}
                placeholder="Contoh: 3 tahun, 36 bulan, 100,000 km"
              />
            </div>
          </CardContent>
        </Card>

        {/* Purchase Details Section */}
        <Card>
          <CardHeader>
            <CardTitle>Butiran Pembelian</CardTitle>
            <CardDescription>
              Maklumat pesanan kerajaan dan kontrak
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="governmentOrderNumber">Nombor Pesanan Kerajaan</Label>
              <Input
                id="governmentOrderNumber"
                value={formData.governmentOrderNumber}
                onChange={(e) => handleInputChange('governmentOrderNumber', e.target.value)}
                placeholder="Nombor PK atau rujukan pembelian"
              />
            </div>
            <div>
              <Label htmlFor="governmentOrderDate">Tarikh Pesanan Kerajaan</Label>
              <Input
                id="governmentOrderDate"
                type="date"
                value={formData.governmentOrderDate}
                onChange={(e) => handleInputChange('governmentOrderDate', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="contractNumber">Nombor Kontrak</Label>
              <Input
                id="contractNumber"
                value={formData.contractNumber}
                onChange={(e) => handleInputChange('contractNumber', e.target.value)}
                placeholder="Nombor kontrak jika ada"
              />
            </div>
          </CardContent>
        </Card>

        {/* Supplier Information Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Maklumat Pembekal
            </CardTitle>
            <CardDescription>
              Butiran syarikat atau organisasi pembekal
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="supplierName">Nama Pembekal *</Label>
              <Input
                id="supplierName"
                value={formData.supplierName}
                onChange={(e) => handleInputChange('supplierName', e.target.value)}
                placeholder="Nama syarikat atau organisasi pembekal"
                required
              />
            </div>
            <div>
              <Label htmlFor="supplierAddress">Alamat Pembekal</Label>
              <Textarea
                id="supplierAddress"
                value={formData.supplierAddress}
                onChange={(e) => handleInputChange('supplierAddress', e.target.value)}
                placeholder="Alamat lengkap pembekal"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Specifications Section */}
        <Card>
          <CardHeader>
            <CardTitle>Spesifikasi dan Catatan</CardTitle>
            <CardDescription>
              Maklumat teknikal terperinci dan catatan tambahan
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="specifications">Spesifikasi</Label>
              <Textarea
                id="specifications"
                value={formData.specifications}
                onChange={(e) => handleInputChange('specifications', e.target.value)}
                placeholder="Spesifikasi terperinci aset (CPU, RAM, storage, dsb.)"
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor="notes">Catatan</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder="Catatan tambahan atau maklumat penting"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Department Head Approval Section */}
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Kelulusan/Pengesahan Ketua Jabatan
            </CardTitle>
            <CardDescription>
              Pengesahan oleh pegawai yang bertanggungjawab
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="departmentHeadName">Nama Ketua Jabatan *</Label>
              <Input
                id="departmentHeadName"
                value={formData.departmentHeadName}
                onChange={(e) => handleInputChange('departmentHeadName', e.target.value)}
                placeholder="Nama penuh pegawai"
                required
              />
            </div>
            <div>
              <Label htmlFor="departmentHeadPosition">Jawatan *</Label>
              <Input
                id="departmentHeadPosition"
                value={formData.departmentHeadPosition}
                onChange={(e) => handleInputChange('departmentHeadPosition', e.target.value)}
                placeholder="Jawatan rasmi"
                required
              />
            </div>
            <div>
              <Label htmlFor="approvalDate">Tarikh Kelulusan/Pengesahan *</Label>
              <Input
                id="approvalDate"
                type="date"
                value={formData.approvalDate}
                onChange={(e) => handleInputChange('approvalDate', e.target.value)}
                required
              />
            </div>
          </CardContent>
        </Card>

        {/* Components Section (for Fixed Assets only) */}
        {isFixedAsset && (
          <Card className="border-purple-200">
            <CardHeader>
              <CardTitle>Komponen/Aksesori (KEW.PA-3B)</CardTitle>
              <CardDescription>
                Komponen yang dibekalkan bersama aset utama (opsional)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {formData.components.map((component, index) => (
                <div key={index} className="border rounded-lg p-4 mb-4 bg-gray-50">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-medium">Komponen {index + 1}</h4>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeComponent(index)}
                    >
                      Buang
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Jenis Komponen</Label>
                      <Input
                        value={component.componentType}
                        onChange={(e) => updateComponent(index, 'componentType', e.target.value)}
                        placeholder="Contoh: Monitor, Papan Kekunci, Tetikus"
                      />
                    </div>
                    <div>
                      <Label>Jenama</Label>
                      <Input
                        value={component.brand}
                        onChange={(e) => updateComponent(index, 'brand', e.target.value)}
                        placeholder="Jenama komponen"
                      />
                    </div>
                    <div>
                      <Label>Model</Label>
                      <Input
                        value={component.model}
                        onChange={(e) => updateComponent(index, 'model', e.target.value)}
                        placeholder="Model komponen"
                      />
                    </div>
                    <div>
                      <Label>Kos (RM)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        value={component.cost}
                        onChange={(e) => updateComponent(index, 'cost', e.target.value)}
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <Label>Tempoh Jaminan</Label>
                      <Input
                        value={component.warrantyPeriod}
                        onChange={(e) => updateComponent(index, 'warrantyPeriod', e.target.value)}
                        placeholder="Tempoh jaminan komponen"
                      />
                    </div>
                    <div>
                      <Label>Status Komponen</Label>
                      <Select 
                        value={component.componentStatus} 
                        onValueChange={(value) => updateComponent(index, 'componentStatus', value)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="original">Asal</SelectItem>
                          <SelectItem value="additional">Tambahan</SelectItem>
                          <SelectItem value="upgrade">Naik Taraf</SelectItem>
                          <SelectItem value="replacement">Penggantian</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}

              <Button
                type="button"
                variant="outline"
                onClick={addComponent}
                className="w-full"
              >
                Tambah Komponen
              </Button>
            </CardContent>
          </Card>
        )}

        <Separator />

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/assets')}
            disabled={loading}
          >
            Batal
          </Button>
          <Button type="submit" disabled={loading} className="min-w-[200px]">
            {loading ? 'Memproses...' : `Daftar ${isFixedAsset ? 'Harta Modal' : 'Aset Bernilai Rendah'}`}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AssetRegistrationKEWPA;