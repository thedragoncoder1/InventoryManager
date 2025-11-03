
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Calendar, Upload, QrCode, FileText } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface GovernmentAssetFormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
  mode?: 'create' | 'edit';
}

const GovernmentAssetForm: React.FC<GovernmentAssetFormProps> = ({
  onSubmit,
  initialData,
  mode = 'create'
}) => {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  
  const form = useForm({
    defaultValues: initialData || {
      // Asset Identification
      assetTag: '',
      registrationNumber: '',
      barcode: '',
      
      // Basic Information
      name: '',
      description: '',
      category: '',
      subCategory: '',
      brand: '',
      model: '',
      serialNumber: '',
      
      // Financial Information
      acquisitionCost: '',
      currentValue: '',
      depreciationRate: '',
      purchaseDate: '',
      warrantyEndDate: '',
      
      // Location & Department
      department: '',
      location: '',
      building: '',
      floor: '',
      room: '',
      
      // Condition & Status
      condition: '',
      status: '',
      lastMaintenanceDate: '',
      nextMaintenanceDate: '',
      
      // Supplier Information
      supplierName: '',
      supplierContact: '',
      purchaseOrderNumber: '',
      
      // Additional Information
      insuranceValue: '',
      insurancePolicyNumber: '',
      riskLevel: '',
      compliance: [],
      notes: ''
    }
  });

  const governmentDepartments = [
    'KEWPA - Kementerian Wang',
    'KEWPS - Kementerian Stor',
    'KEWAH - Kementerian Aset',
    'Jabatan Akauntan Negara',
    'Jabatan Audit Negara',
    'Jabatan Perkhidmatan Awam',
    'Jabatan Teknologi Maklumat'
  ];

  const assetCategories = [
    { value: 'computing', label: 'Peralatan Komputer', subcategories: ['Desktop', 'Laptop', 'Server', 'Printer', 'Scanner'] },
    { value: 'furniture', label: 'Perabot Pejabat', subcategories: ['Meja', 'Kerusi', 'Kabinet', 'Rak Buku'] },
    { value: 'vehicle', label: 'Kenderaan', subcategories: ['Kereta', 'Motosikal', 'Lori', 'Van'] },
    { value: 'machinery', label: 'Jentera & Alatan', subcategories: ['Jentera Berat', 'Alatan Elektrik', 'Alatan Manual'] },
    { value: 'electronics', label: 'Elektronik', subcategories: ['TV', 'Proyektor', 'Sound System', 'Camera'] }
  ];

  const complianceStandards = [
    'ISO 27001 - Keselamatan Maklumat',
    'MS 1500 - Sistem Pengurusan Kualiti',
    'MAMPU - Garis Panduan ICT',
    'Akta Rahsia Rasmi 1972',
    'Peraturan Perbendaharaan'
  ];

  const handleStepSubmit = (data: any) => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Generate asset tag if creating new asset
      if (mode === 'create') {
        const dept = data.department.split(' - ')[0];
        const year = new Date().getFullYear();
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        data.assetTag = `${dept}${year}${random}`;
        data.registrationNumber = `REG${data.assetTag}`;
      }
      
      onSubmit(data);
      toast({
        title: mode === 'create' ? 'Aset Berjaya Didaftarkan' : 'Aset Berjaya Dikemas Kini',
        description: `Asset Tag: ${data.assetTag}`,
      });
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">1. Maklumat Pengenalan Aset</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Aset *</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: Dell Desktop Computer" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kategori *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {assetCategories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="brand"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jenama</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: Dell, HP, Acer" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="model"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Model</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: OptiPlex 7090" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="serialNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombor Siri</FormLabel>
                <FormControl>
                  <Input placeholder="Nombor siri dari pengilang" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="mt-4">
              <FormLabel>Penerangan Terperinci</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Penerangan lengkap tentang aset ini..."
                  rows={3}
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">2. Maklumat Kewangan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="acquisitionCost"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kos Perolehan (RM) *</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" placeholder="0.00" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="currentValue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nilai Semasa (RM)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" placeholder="0.00" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="purchaseDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tarikh Pembelian *</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="warrantyEndDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tarikh Tamat Waranti</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="supplierName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Pembekal</FormLabel>
                <FormControl>
                  <Input placeholder="Nama syarikat pembekal" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="purchaseOrderNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombor Pesanan Pembelian</FormLabel>
                <FormControl>
                  <Input placeholder="PO Number" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">3. Lokasi & Jabatan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="department"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Jabatan *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih jabatan" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {governmentDepartments.map((dept) => (
                      <SelectItem key={dept} value={dept}>
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Lokasi *</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: Putrajaya, Shah Alam" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="building"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bangunan</FormLabel>
                <FormControl>
                  <Input placeholder="Nama bangunan" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="floor"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tingkat</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: Tingkat 5" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="room"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bilik/Ruang</FormLabel>
                <FormControl>
                  <Input placeholder="Contoh: Bilik 501A" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-4">4. Status & Pematuhan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="condition"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Keadaan Aset *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih keadaan" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="excellent">Cemerlang</SelectItem>
                    <SelectItem value="good">Baik</SelectItem>
                    <SelectItem value="fair">Sederhana</SelectItem>
                    <SelectItem value="poor">Kurang Baik</SelectItem>
                    <SelectItem value="damaged">Rosak</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status Penggunaan *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="active">Aktif</SelectItem>
                    <SelectItem value="inactive">Tidak Aktif</SelectItem>
                    <SelectItem value="maintenance">Penyelenggaraan</SelectItem>
                    <SelectItem value="disposed">Dilupuskan</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="riskLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tahap Risiko</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih tahap risiko" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="low">Rendah</SelectItem>
                    <SelectItem value="medium">Sederhana</SelectItem>
                    <SelectItem value="high">Tinggi</SelectItem>
                    <SelectItem value="critical">Kritikal</SelectItem>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="insuranceValue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nilai Insurans (RM)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" placeholder="0.00" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Catatan Tambahan</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Sebarang catatan tambahan..."
                  rows={3}
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
      </div>
    </div>
  );

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="w-5 h-5" />
          <span>{mode === 'create' ? 'Daftar Aset Baharu' : 'Kemaskini Aset'}</span>
        </CardTitle>
        
        {/* Progress Indicator */}
        <div className="flex space-x-2 mt-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                i <= step ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
              }`}>
                {i}
              </div>
              {i < 4 && <div className={`w-12 h-0.5 mx-2 ${i < step ? 'bg-blue-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
      </CardHeader>
      
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleStepSubmit)} className="space-y-6">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
            
            <Separator />
            
            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => step > 1 && setStep(step - 1)}
                disabled={step === 1}
              >
                Kembali
              </Button>
              
              <Button type="submit">
                {step < 4 ? 'Seterusnya' : (mode === 'create' ? 'Daftar Aset' : 'Kemaskini Aset')}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default GovernmentAssetForm;
