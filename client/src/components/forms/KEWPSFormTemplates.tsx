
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
  Package, 
  Truck, 
  Database, 
  CheckCircle,
  Save,
  Print,
  Download,
  Plus,
  Minus
} from "lucide-react";

interface FormProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

interface StockItem {
  stockCode: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// KEW.PS-1: Store Receipt Voucher
const KEWPSForm1: React.FC<FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    receiptDate: initialData.receiptDate || '',
    voucherNumber: initialData.voucherNumber || '',
    supplierName: initialData.supplierName || '',
    supplierAddress: initialData.supplierAddress || '',
    deliveryOrder: initialData.deliveryOrder || '',
    purchaseOrder: initialData.purchaseOrder || '',
    contractNumber: initialData.contractNumber || '',
    receivedBy: initialData.receivedBy || '',
    storeLocation: initialData.storeLocation || '',
    remarks: initialData.remarks || ''
  });

  const [stockItems, setStockItems] = useState<StockItem[]>(
    initialData.stockItems || [{ stockCode: '', description: '', quantity: 0, unitPrice: 0, totalPrice: 0 }]
  );

  const addStockItem = () => {
    setStockItems([...stockItems, { stockCode: '', description: '', quantity: 0, unitPrice: 0, totalPrice: 0 }]);
  };

  const removeStockItem = (index: number) => {
    setStockItems(stockItems.filter((_, i) => i !== index));
  };

  const updateStockItem = (index: number, field: keyof StockItem, value: any) => {
    const updated = stockItems.map((item, i) => {
      if (i === index) {
        const newItem = { ...item, [field]: value };
        if (field === 'quantity' || field === 'unitPrice') {
          newItem.totalPrice = newItem.quantity * newItem.unitPrice;
        }
        return newItem;
      }
      return item;
    });
    setStockItems(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, stockItems, formType: 'KEW.PS-1' });
  };

  const totalValue = stockItems.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <ModernCard variant="kewps">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-green-600" />
            <div>
              <CardTitle>KEW.PS-1: Borang Terimaan Barang-Barang (BTB)</CardTitle>
              <CardDescription>Store Receipt Voucher - Record stock receipt from suppliers</CardDescription>
            </div>
          </div>
          <ModernBadge variant="kewps">Official Form</ModernBadge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Receipt Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-green-50 rounded-lg">
            <h3 className="col-span-full font-semibold text-green-900 mb-2">Receipt Information</h3>
            <div className="space-y-2">
              <Label htmlFor="receiptDate">Receipt Date *</Label>
              <Input
                id="receiptDate"
                type="date"
                value={formData.receiptDate}
                onChange={(e) => setFormData({...formData, receiptDate: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voucherNumber">Voucher Number *</Label>
              <Input
                id="voucherNumber"
                value={formData.voucherNumber}
                onChange={(e) => setFormData({...formData, voucherNumber: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="storeLocation">Store Location *</Label>
              <Input
                id="storeLocation"
                value={formData.storeLocation}
                onChange={(e) => setFormData({...formData, storeLocation: e.target.value})}
                required
              />
            </div>
          </div>

          {/* Supplier Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="col-span-full font-semibold text-blue-900 mb-2">Supplier Information</h3>
            <div className="space-y-2">
              <Label htmlFor="supplierName">Supplier Name *</Label>
              <Input
                id="supplierName"
                value={formData.supplierName}
                onChange={(e) => setFormData({...formData, supplierName: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryOrder">Delivery Order No.</Label>
              <Input
                id="deliveryOrder"
                value={formData.deliveryOrder}
                onChange={(e) => setFormData({...formData, deliveryOrder: e.target.value})}
              />
            </div>
            <div className="space-y-2 col-span-full">
              <Label htmlFor="supplierAddress">Supplier Address</Label>
              <Textarea
                id="supplierAddress"
                value={formData.supplierAddress}
                onChange={(e) => setFormData({...formData, supplierAddress: e.target.value})}
              />
            </div>
          </div>

          {/* Stock Items */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Stock Items</h3>
              <Button type="button" variant="outline" size="sm" onClick={addStockItem}>
                <Plus className="h-4 w-4 mr-1" />
                Add Item
              </Button>
            </div>
            
            <div className="space-y-4">
              {stockItems.map((item, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-6 gap-2 p-3 bg-white rounded border">
                  <div className="space-y-1">
                    <Label className="text-xs">Stock Code *</Label>
                    <Input
                      value={item.stockCode}
                      onChange={(e) => updateStockItem(index, 'stockCode', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1 col-span-2">
                    <Label className="text-xs">Description *</Label>
                    <Input
                      value={item.description}
                      onChange={(e) => updateStockItem(index, 'description', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Quantity *</Label>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateStockItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Unit Price (RM)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(e) => updateStockItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div className="space-y-1 flex items-end gap-2">
                    <div className="flex-1">
                      <Label className="text-xs">Total (RM)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={item.totalPrice.toFixed(2)}
                        readOnly
                        className="bg-gray-100"
                      />
                    </div>
                    {stockItems.length > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeStockItem(index)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded text-right">
              <span className="font-semibold text-blue-900">
                Total Value: RM {totalValue.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-amber-50 rounded-lg">
            <div className="space-y-2">
              <Label htmlFor="receivedBy">Received By *</Label>
              <Input
                id="receivedBy"
                value={formData.receivedBy}
                onChange={(e) => setFormData({...formData, receivedBy: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contractNumber">Contract Number</Label>
              <Input
                id="contractNumber"
                value={formData.contractNumber}
                onChange={(e) => setFormData({...formData, contractNumber: e.target.value})}
              />
            </div>
            <div className="space-y-2 col-span-full">
              <Label htmlFor="remarks">Remarks</Label>
              <Textarea
                id="remarks"
                value={formData.remarks}
                onChange={(e) => setFormData({...formData, remarks: e.target.value})}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <ModernButton type="submit" variant="kewps" className="flex-1">
              <Save className="h-4 w-4 mr-2" />
              Submit Receipt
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

// KEW.PS-2: Store Issue Voucher
const KEWPSForm2: React.FC<FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    issueDate: initialData.issueDate || '',
    voucherNumber: initialData.voucherNumber || '',
    requestedBy: initialData.requestedBy || '',
    department: initialData.department || '',
    purpose: initialData.purpose || '',
    issuedBy: initialData.issuedBy || '',
    authorizedBy: initialData.authorizedBy || '',
    remarks: initialData.remarks || ''
  });

  const [stockItems, setStockItems] = useState<StockItem[]>(
    initialData.stockItems || [{ stockCode: '', description: '', quantity: 0, unitPrice: 0, totalPrice: 0 }]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, stockItems, formType: 'KEW.PS-2' });
  };

  return (
    <ModernCard variant="kewps">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6 text-green-600" />
            <div>
              <CardTitle>KEW.PS-2: Baucar Pengeluaran Stor</CardTitle>
              <CardDescription>Store Issue Voucher - Record stock issuance to departments</CardDescription>
            </div>
          </div>
          <ModernBadge variant="kewps">Official Form</ModernBadge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-green-50 rounded-lg">
            <div className="space-y-2">
              <Label htmlFor="issueDate">Issue Date *</Label>
              <Input
                id="issueDate"
                type="date"
                value={formData.issueDate}
                onChange={(e) => setFormData({...formData, issueDate: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="voucherNumber">Issue Voucher No. *</Label>
              <Input
                id="voucherNumber"
                value={formData.voucherNumber}
                onChange={(e) => setFormData({...formData, voucherNumber: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department *</Label>
              <Input
                id="department"
                value={formData.department}
                onChange={(e) => setFormData({...formData, department: e.target.value})}
                required
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <ModernButton type="submit" variant="kewps" className="flex-1">
              <CheckCircle className="h-4 w-4 mr-2" />
              Process Issue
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

// KEW.PS-3: Stock Register
const KEWPSForm3: React.FC<FormProps> = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    stockCode: initialData.stockCode || '',
    description: initialData.description || '',
    unitOfMeasure: initialData.unitOfMeasure || '',
    storageLocation: initialData.storageLocation || '',
    minimumLevel: initialData.minimumLevel || '',
    maximumLevel: initialData.maximumLevel || '',
    reorderLevel: initialData.reorderLevel || '',
    standardPrice: initialData.standardPrice || '',
    category: initialData.category || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, formType: 'KEW.PS-3' });
  };

  return (
    <ModernCard variant="kewps">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-6 w-6 text-green-600" />
            <div>
              <CardTitle>KEW.PS-3: Daftar Stok</CardTitle>
              <CardDescription>Stock Register - Register stock control cards and manage storage</CardDescription>
            </div>
          </div>
          <ModernBadge variant="kewps">Core Integration</ModernBadge>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stockCode">Stock Code *</Label>
              <Input
                id="stockCode"
                value={formData.stockCode}
                onChange={(e) => setFormData({...formData, stockCode: e.target.value})}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="office_supplies">Office Supplies</SelectItem>
                  <SelectItem value="cleaning">Cleaning Supplies</SelectItem>
                  <SelectItem value="medical">Medical Supplies</SelectItem>
                  <SelectItem value="maintenance">Maintenance Items</SelectItem>
                  <SelectItem value="consumables">Consumables</SelectItem>
                </SelectContent>
              </Select>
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
          </div>

          <div className="flex gap-4 pt-4">
            <ModernButton type="submit" variant="kewps" className="flex-1">
              <CheckCircle className="h-4 w-4 mr-2" />
              Register Stock
            </ModernButton>
            <Button type="button" variant="outline">
              <Print className="h-4 w-4 mr-2" />
              Print Card
            </Button>
          </div>
        </form>
      </CardContent>
    </ModernCard>
  );
};

export const KEWPSFormTemplates = {
  'KEW.PS-1': KEWPSForm1,
  'KEW.PS-2': KEWPSForm2,
  'KEW.PS-3': KEWPSForm3
};
