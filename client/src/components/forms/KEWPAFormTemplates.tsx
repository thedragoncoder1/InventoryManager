import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ModernCard } from "@/components/shared/ModernCard";
import { ModernBadge } from "@/components/shared/ModernBadge";
import { Building2, FileText, Calendar, User, DollarSign, MapPin, Truck, CheckCircle } from "lucide-react";

// KEW.PA-1: Asset Reception Record
export function KEWPAForm1({ onSubmit, initialData }: { onSubmit: (data: any) => void, initialData?: any }) {
  return (
    <ModernCard variant="kewpa">
      <CardHeader className="bg-blue-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              KEW.PA-1: Asset Reception Record
            </CardTitle>
            <CardDescription>Record of Asset Reception (Rekod Penerimaan Aset)</CardDescription>
          </div>
          <ModernBadge variant="kewpa">KEW.PA</ModernBadge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Header Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="reception-date">Date of Reception</Label>
            <Input type="date" id="reception-date" defaultValue={initialData?.receptionDate} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reception-number">Reception Number</Label>
            <Input id="reception-number" placeholder="R/2025/001" defaultValue={initialData?.receptionNumber} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="department">Receiving Department</Label>
            <Input id="department" placeholder="IT Department" defaultValue={initialData?.department} />
          </div>
        </div>

        <Separator />

        {/* Asset Details */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-blue-600" />
            Asset Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="asset-description">Asset Description</Label>
              <Textarea 
                id="asset-description" 
                placeholder="Detailed description of the asset..." 
                defaultValue={initialData?.assetDescription}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="asset-category">Asset Category</Label>
              <Select defaultValue={initialData?.assetCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="furniture">Furniture & Fittings</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="vehicle">Vehicle</SelectItem>
                  <SelectItem value="building">Building & Structure</SelectItem>
                  <SelectItem value="computer">Computer & IT Equipment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input type="number" id="quantity" placeholder="1" defaultValue={initialData?.quantity} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-price">Unit Price (RM)</Label>
              <Input type="number" step="0.01" id="unit-price" placeholder="0.00" defaultValue={initialData?.unitPrice} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Supplier Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Truck className="h-5 w-5 text-blue-600" />
            Supplier Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="supplier-name">Supplier Name</Label>
              <Input id="supplier-name" placeholder="Company Name Sdn Bhd" defaultValue={initialData?.supplierName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supplier-address">Supplier Address</Label>
              <Textarea id="supplier-address" placeholder="Complete address..." defaultValue={initialData?.supplierAddress} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-note">Delivery Note Number</Label>
              <Input id="delivery-note" placeholder="DN-2025-001" defaultValue={initialData?.deliveryNote} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invoice-number">Invoice Number</Label>
              <Input id="invoice-number" placeholder="INV-2025-001" defaultValue={initialData?.invoiceNumber} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Authorization */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <User className="h-5 w-5 text-blue-600" />
            Authorization
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="received-by">Received By</Label>
              <Input id="received-by" placeholder="Officer Name" defaultValue={initialData?.receivedBy} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="received-date">Date Received</Label>
              <Input type="date" id="received-date" defaultValue={initialData?.receivedDate} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="verified-by">Verified By</Label>
              <Input id="verified-by" placeholder="Supervisor Name" defaultValue={initialData?.verifiedBy} />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={() => onSubmit({})} className="bg-blue-600 hover:bg-blue-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Submit KEW.PA-1
          </Button>
          <Button variant="outline">Save Draft</Button>
          <Button variant="outline">Print Form</Button>
        </div>
      </CardContent>
    </ModernCard>
  );
}

// KEW.PA-2: Asset Registration Certificate
export function KEWPAForm2({ onSubmit, initialData }: { onSubmit: (data: any) => void, initialData?: any }) {
  return (
    <ModernCard variant="kewpa">
      <CardHeader className="bg-blue-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              KEW.PA-2: Asset Registration Certificate
            </CardTitle>
            <CardDescription>Certificate of Asset Registration (Sijil Pendaftaran Aset)</CardDescription>
          </div>
          <ModernBadge variant="kewpa">KEW.PA</ModernBadge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Asset Registration Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="registration-date">Registration Date</Label>
            <Input type="date" id="registration-date" defaultValue={initialData?.registrationDate} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="asset-tag">Asset Tag Number</Label>
            <Input id="asset-tag" placeholder="AST-2025-001" defaultValue={initialData?.assetTag} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="registration-number">Registration Number</Label>
            <Input id="registration-number" placeholder="REG/2025/001" defaultValue={initialData?.registrationNumber} />
          </div>
        </div>

        <Separator />

        {/* Asset Classification */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Asset Classification</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="asset-type">Asset Type</Label>
              <Select defaultValue={initialData?.assetType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="capital">Capital Asset (≥RM2,000)</SelectItem>
                  <SelectItem value="low-value">Low Value Asset (&lt;RM2,000)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="depreciation-rate">Depreciation Rate (%)</Label>
              <Input type="number" step="0.1" id="depreciation-rate" placeholder="10.0" defaultValue={initialData?.depreciationRate} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="useful-life">Useful Life (Years)</Label>
              <Input type="number" id="useful-life" placeholder="5" defaultValue={initialData?.usefulLife} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="asset-condition">Asset Condition</Label>
              <Select defaultValue={initialData?.assetCondition}>
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excellent">Excellent</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                  <SelectItem value="poor">Poor</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* Location Assignment */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <MapPin className="h-5 w-5 text-blue-600" />
            Location Assignment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="assigned-location">Assigned Location</Label>
              <Input id="assigned-location" placeholder="Room 301, Building A" defaultValue={initialData?.assignedLocation} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="custodian">Asset Custodian</Label>
              <Input id="custodian" placeholder="Ahmad bin Ali" defaultValue={initialData?.custodian} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="custodian-department">Custodian Department</Label>
              <Input id="custodian-department" placeholder="Finance Department" defaultValue={initialData?.custodianDepartment} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="custodian-phone">Custodian Phone</Label>
              <Input id="custodian-phone" placeholder="03-1234-5678" defaultValue={initialData?.custodianPhone} />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={() => onSubmit({})} className="bg-blue-600 hover:bg-blue-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Issue Certificate
          </Button>
          <Button variant="outline">Generate QR Code</Button>
          <Button variant="outline">Print Certificate</Button>
        </div>
      </CardContent>
    </ModernCard>
  );
}

// KEW.PA-3: Asset Register
export function KEWPAForm3({ onSubmit, initialData }: { onSubmit: (data: any) => void, initialData?: any }) {
  return (
    <ModernCard variant="kewpa">
      <CardHeader className="bg-blue-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              KEW.PA-3: Asset Register
            </CardTitle>
            <CardDescription>Master Asset Register (Daftar Induk Aset)</CardDescription>
          </div>
          <ModernBadge variant="kewpa">KEW.PA</ModernBadge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Register Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="register-number">Register Number</Label>
            <Input id="register-number" placeholder="AR-2025-001" defaultValue={initialData?.registerNumber} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-date">Register Date</Label>
            <Input type="date" id="register-date" defaultValue={initialData?.registerDate} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="financial-year">Financial Year</Label>
            <Select defaultValue={initialData?.financialYear}>
              <SelectTrigger>
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Separator />

        {/* Asset Financial Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-blue-600" />
            Financial Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="acquisition-cost">Acquisition Cost (RM)</Label>
              <Input type="number" step="0.01" id="acquisition-cost" placeholder="0.00" defaultValue={initialData?.acquisitionCost} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="current-value">Current Book Value (RM)</Label>
              <Input type="number" step="0.01" id="current-value" placeholder="0.00" defaultValue={initialData?.currentValue} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="accumulated-depreciation">Accumulated Depreciation (RM)</Label>
              <Input type="number" step="0.01" id="accumulated-depreciation" placeholder="0.00" defaultValue={initialData?.accumulatedDepreciation} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="insurance-value">Insurance Value (RM)</Label>
              <Input type="number" step="0.01" id="insurance-value" placeholder="0.00" defaultValue={initialData?.insuranceValue} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Asset Status */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Asset Status & History</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="current-status">Current Status</Label>
              <Select defaultValue={initialData?.currentStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="maintenance">Under Maintenance</SelectItem>
                  <SelectItem value="storage">In Storage</SelectItem>
                  <SelectItem value="disposed">Disposed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="last-inspection">Last Inspection Date</Label>
              <Input type="date" id="last-inspection" defaultValue={initialData?.lastInspection} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="next-inspection">Next Inspection Due</Label>
              <Input type="date" id="next-inspection" defaultValue={initialData?.nextInspection} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="warranty-expiry">Warranty Expiry</Label>
              <Input type="date" id="warranty-expiry" defaultValue={initialData?.warrantyExpiry} />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={() => onSubmit({})} className="bg-blue-600 hover:bg-blue-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Update Register
          </Button>
          <Button variant="outline">Export Register</Button>
          <Button variant="outline">Generate Report</Button>
        </div>
      </CardContent>
    </ModernCard>
  );
}

// Export all form components
export const KEWPAFormTemplates = {
  'KEW.PA-1': KEWPAForm1,
  'KEW.PA-2': KEWPAForm2,
  'KEW.PA-3': KEWPAForm3,
};