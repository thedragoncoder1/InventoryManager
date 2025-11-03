
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernButton } from "@/components/shared/ModernButton";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { 
  FileText, 
  Building2, 
  Package, 
  Calendar, 
  DollarSign,
  User,
  MapPin,
  CheckCircle,
  Save,
  Print,
  Download
} from "lucide-react";

interface FormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

// KEW.PA-1: Asset Reception Form
const KEWPAForm1: React.FC<FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    receiptDate: initialData.receiptDate || '',
    supplierName: initialData.supplierName || '',
    supplierAddress: initialData.supplierAddress || '',
    deliveryOrder: initialData.deliveryOrder || '',
    purchaseOrder: initialData.purchaseOrder || '',
    contractNumber: initialData.contractNumber || '',
    assetDescription: initialData.assetDescription || '',
    quantity: initialData.quantity || '',
    unitPrice: initialData.unitPrice || '',
    totalValue: initialData.totalValue || '',
    receivedBy: initialData.receivedBy || '',
    designation: initialData.designation || '',
    condition: initialData.condition || 'good',
    remarks: initialData.remarks || ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      ...(field === 'quantity' || field === 'unitPrice' ? {
        totalValue: (parseFloat(prev.quantity || '0') * parseFloat(prev.unitPrice || '0')).toString()
      } : {})
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, formType: 'KEW.PA-1' });
  };

  return (
    <ModernCard variant="kewpa">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-blue-600" />
            <div>
              <CardTitle>KEW.PA-1: Borang Terimaan Aset</CardTitle>
              <CardDescription>Asset Reception Form - Record receipt of assets</CardDescription>
            </div>
          </div>
          <ModernBadge variant="kewpa">Official Form</ModernBadge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Supplier Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="col-span-full font-semibold text-blue-900 mb-2">Supplier Information</h3>
            <div className="space-y-2">
              <Label htmlFor="receiptDate">Receipt Date *</Label>
              <Input
                id="receiptDate"
                type="date"
                value={formData.receiptDate}
                onChange={(e) => handleInputChange('receiptDate', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supplierName">Supplier Name *</Label>
              <Input
                id="supplierName"
                value={formData.supplierName}
                onChange={(e) => handleInputChange('supplierName', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 col-span-full">
              <Label htmlFor="supplierAddress">Supplier Address *</Label>
              <Textarea
                id="supplierAddress"
                value={formData.supplierAddress}
                onChange={(e) => handleInputChange('supplierAddress', e.target.value)}
                required
              />
            </div>
          </div>

          {/* Order Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="col-span-full font-semibold text-gray-900 mb-2">Order Information</h3>
            <div className="space-y-2">
              <Label htmlFor="deliveryOrder">Delivery Order No.</Label>
              <Input
                id="deliveryOrder"
                value={formData.deliveryOrder}
                onChange={(e) => handleInputChange('deliveryOrder', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="purchaseOrder">Purchase Order No.</Label>
              <Input
                id="purchaseOrder"
                value={formData.purchaseOrder}
                onChange={(e) => handleInputChange('purchaseOrder', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contractNumber">Contract Number</Label>
              <Input
                id="contractNumber"
                value={formData.contractNumber}
                onChange={(e) => handleInputChange('contractNumber', e.target.value)}
              />
            </div>
          </div>

          {/* Asset Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-green-50 rounded-lg">
            <h3 className="col-span-full font-semibold text-green-900 mb-2">Asset Information</h3>
            <div className="space-y-2 col-span-full">
              <Label htmlFor="assetDescription">Asset Description *</Label>
              <Textarea
                id="assetDescription"
                value={formData.assetDescription}
                onChange={(e) => handleInputChange('assetDescription', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => handleInputChange('quantity', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitPrice">Unit Price (RM) *</Label>
              <Input
                id="unitPrice"
                type="number"
                step="0.01"
                value={formData.unitPrice}
                onChange={(e) => handleInputChange('unitPrice', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="totalValue">Total Value (RM)</Label>
              <Input
                id="totalValue"
                type="number"
                step="0.01"
                value={formData.totalValue}
                readOnly
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="condition">Asset Condition *</Label>
              <Select value={formData.condition} onValueChange={(value) => handleInputChange('condition', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="damaged">Damaged</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Receiver Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-amber-50 rounded-lg">
            <h3 className="col-span-full font-semibold text-amber-900 mb-2">Receiver Information</h3>
            <div className="space-y-2">
              <Label htmlFor="receivedBy">Received By *</Label>
              <Input
                id="receivedBy"
                value={formData.receivedBy}
                onChange={(e) => handleInputChange('receivedBy', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="designation">Designation *</Label>
              <Input
                id="designation"
                value={formData.designation}
                onChange={(e) => handleInputChange('designation', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2 col-span-full">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks}
                onChange={(e) => handleInputChange('remarks', e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <ModernButton type="submit" variant="kewpa" className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Submit Form
            </ModernButton>
            <Button type="button" variant="outline">
              <Print className="h-4 w-4 mr-2" />
              Print
            </Button>
            <Button type="button" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </form>
      </CardContent>
    </ModernCard>
  );
};

// KEW.PA-2: Capital Asset Registry
const KEWPAForm2: React.FC<FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    nationalCode: initialData.nationalCode || '',
    assetCategory: initialData.assetCategory || '',
    assetSubCategory: initialData.assetSubCategory || '',
    originalValue: initialData.originalValue || '',
    acquisitionDate: initialData.acquisitionDate || '',
    usefulLife: initialData.usefulLife || '',
    depreciationMethod: initialData.depreciationMethod || 'straight_line',
    currentValue: initialData.currentValue || '',
    location: initialData.location || '',
    custodian: initialData.custodian || '',
    condition: initialData.condition || 'good',
    maintenanceSchedule: initialData.maintenanceSchedule || 'annual'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, formType: 'KEW.PA-2' });
  };

  return (
    <ModernCard variant="kewpa">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-6 w-6 text-blue-600" />
            <div>
              <CardTitle>KEW.PA-2: Daftar Harta Modal</CardTitle>
              <CardDescription>Capital Asset Registry - Register capital assets (≥RM1,000)</CardDescription>
            </div>
          </div>
          <ModernBadge variant="kewpa">Auto-Generated</ModernBadge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nationalCode">National Asset Code *</Label>
              <Input
                id="nationalCode"
                value={formData.nationalCode}
                onChange={(e) => setFormData({...formData, nationalCode: e.target.value})}
                placeholder="e.g., NA2025001"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assetCategory">Asset Category *</Label>
              <Select value={formData.assetCategory} onValueChange={(value) => setFormData({...formData, assetCategory: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="furniture">Furniture & Fittings</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="vehicle">Vehicle</SelectItem>
                  <SelectItem value="computer">Computer Equipment</SelectItem>
                  <SelectItem value="building">Building & Infrastructure</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="originalValue">Original Value (RM) *</Label>
              <Input
                id="originalValue"
                type="number"
                step="0.01"
                value={formData.originalValue}
                onChange={(e) => setFormData({...formData, originalValue: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="acquisitionDate">Acquisition Date *</Label>
              <Input
                id="acquisitionDate"
                type="date"
                value={formData.acquisitionDate}
                onChange={(e) => setFormData({...formData, acquisitionDate: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <ModernButton type="submit" variant="kewpa" className="flex-1">
              <CheckCircle className="h-4 w-4 mr-2" />
              Register Asset
            </ModernButton>
            <Button type="button" variant="outline">
              <Print className="h-4 w-4 mr-2" />
              Print Certificate
            </Button>
          </div>
        </form>
      </CardContent>
    </ModernCard>
  );
};

// KEW.PA-3: Low-Value Asset Registry
const KEWPAForm3: React.FC<FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    nationalCode: initialData.nationalCode || '',
    assetType: initialData.assetType || '',
    description: initialData.description || '',
    acquisitionPrice: initialData.acquisitionPrice || '',
    quantity: initialData.quantity || '',
    totalValue: initialData.totalValue || '',
    supplier: initialData.supplier || '',
    acquisitionDate: initialData.acquisitionDate || '',
    location: initialData.location || '',
    custodian: initialData.custodian || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, formType: 'KEW.PA-3' });
  };

  return (
    <ModernCard variant="kewpa">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-blue-600" />
            <div>
              <CardTitle>KEW.PA-3: Daftar Aset Alih Bernilai Rendah</CardTitle>
              <CardDescription>Low-Value Asset Registry - Register assets &lt;RM1,000</CardDescription>
            </div>
          </div>
          <ModernBadge variant="kewpa">Auto-Generated</ModernBadge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nationalCode">National Asset Code *</Label>
              <Input
                id="nationalCode"
                value={formData.nationalCode}
                onChange={(e) => setFormData({...formData, nationalCode: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="assetType">Asset Type *</Label>
              <Input
                id="assetType"
                value={formData.assetType}
                onChange={(e) => setFormData({...formData, assetType: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2 col-span-full">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="number"
                value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="acquisitionPrice">Unit Price (RM) *</Label>
              <Input
                id="acquisitionPrice"
                type="number"
                step="0.01"
                value={formData.acquisitionPrice}
                onChange={(e) => setFormData({...formData, acquisitionPrice: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <ModernButton type="submit" variant="kewpa" className="flex-1">
              <CheckCircle className="h-4 w-4 mr-2" />
              Register Low-Value Asset
            </ModernButton>
            <Button type="button" variant="outline">
              <Print className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        </form>
      </CardContent>
    </ModernCard>
  );
};

export const KEWPAFormTemplates = {
  'KEW.PA-1': KEWPAForm1,
  'KEW.PA-2': KEWPAForm2,
  'KEW.PA-3': KEWPAForm3
};
