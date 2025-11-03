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
import { Package, FileText, Calendar, User, DollarSign, Truck, CheckCircle, BarChart3 } from "lucide-react";

// KEW.PS-1: Store Receipt Voucher
export function KEWPSForm1({ onSubmit, initialData }: { onSubmit: (data: any) => void, initialData?: any }) {
  return (
    <ModernCard variant="kewps">
      <CardHeader className="bg-green-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-green-600" />
              KEW.PS-1: Store Receipt Voucher
            </CardTitle>
            <CardDescription>Store Receipt Voucher (Baucar Penerimaan Stor)</CardDescription>
          </div>
          <ModernBadge variant="kewps">KEW.PS</ModernBadge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Header Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="receipt-date">Receipt Date</Label>
            <Input type="date" id="receipt-date" defaultValue={initialData?.receiptDate} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="voucher-number">Voucher Number</Label>
            <Input id="voucher-number" placeholder="SRV-2025-001" defaultValue={initialData?.voucherNumber} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-code">Store Code</Label>
            <Input id="store-code" placeholder="ST-001" defaultValue={initialData?.storeCode} />
          </div>
        </div>

        <Separator />

        {/* Item Details */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Package className="h-5 w-5 text-green-600" />
            Item Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="item-description">Item Description</Label>
              <Textarea 
                id="item-description" 
                placeholder="Detailed description of store item..." 
                defaultValue={initialData?.itemDescription}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="item-category">Item Category</Label>
              <Select defaultValue={initialData?.itemCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="office-supplies">Office Supplies</SelectItem>
                  <SelectItem value="stationery">Stationery</SelectItem>
                  <SelectItem value="cleaning">Cleaning Supplies</SelectItem>
                  <SelectItem value="maintenance">Maintenance Items</SelectItem>
                  <SelectItem value="consumables">Consumables</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity-received">Quantity Received</Label>
              <Input type="number" id="quantity-received" placeholder="0" defaultValue={initialData?.quantityReceived} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-measure">Unit of Measurement</Label>
              <Select defaultValue={initialData?.unitMeasure}>
                <SelectTrigger>
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pcs">Pieces</SelectItem>
                  <SelectItem value="boxes">Boxes</SelectItem>
                  <SelectItem value="kg">Kilograms</SelectItem>
                  <SelectItem value="liters">Liters</SelectItem>
                  <SelectItem value="sets">Sets</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-cost">Unit Cost (RM)</Label>
              <Input type="number" step="0.01" id="unit-cost" placeholder="0.00" defaultValue={initialData?.unitCost} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="total-cost">Total Cost (RM)</Label>
              <Input type="number" step="0.01" id="total-cost" placeholder="0.00" defaultValue={initialData?.totalCost} readOnly />
            </div>
          </div>
        </div>

        <Separator />

        {/* Supplier Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Truck className="h-5 w-5 text-green-600" />
            Supplier Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="supplier-name">Supplier Name</Label>
              <Input id="supplier-name" placeholder="Supplier Company Sdn Bhd" defaultValue={initialData?.supplierName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="purchase-order">Purchase Order Number</Label>
              <Input id="purchase-order" placeholder="PO-2025-001" defaultValue={initialData?.purchaseOrder} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="delivery-note">Delivery Note Number</Label>
              <Input id="delivery-note" placeholder="DN-2025-001" defaultValue={initialData?.deliveryNote} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invoice-reference">Invoice Reference</Label>
              <Input id="invoice-reference" placeholder="INV-2025-001" defaultValue={initialData?.invoiceReference} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Store Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Store Assignment</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="storage-location">Storage Location</Label>
              <Input id="storage-location" placeholder="Shelf A-1-2" defaultValue={initialData?.storageLocation} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reorder-level">Reorder Level</Label>
              <Input type="number" id="reorder-level" placeholder="10" defaultValue={initialData?.reorderLevel} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maximum-stock">Maximum Stock Level</Label>
              <Input type="number" id="maximum-stock" placeholder="100" defaultValue={initialData?.maximumStock} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiry-date">Expiry Date (if applicable)</Label>
              <Input type="date" id="expiry-date" defaultValue={initialData?.expiryDate} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Authorization */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <User className="h-5 w-5 text-green-600" />
            Authorization
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="received-by">Received By</Label>
              <Input id="received-by" placeholder="Store Keeper Name" defaultValue={initialData?.receivedBy} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checked-by">Checked By</Label>
              <Input id="checked-by" placeholder="Supervisor Name" defaultValue={initialData?.checkedBy} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="approved-by">Approved By</Label>
              <Input id="approved-by" placeholder="Manager Name" defaultValue={initialData?.approvedBy} />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={() => onSubmit({})} className="bg-green-600 hover:bg-green-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Submit KEW.PS-1
          </Button>
          <Button variant="outline">Save Draft</Button>
          <Button variant="outline">Print Voucher</Button>
        </div>
      </CardContent>
    </ModernCard>
  );
}

// KEW.PS-2: Store Issue Voucher
export function KEWPSForm2({ onSubmit, initialData }: { onSubmit: (data: any) => void, initialData?: any }) {
  return (
    <ModernCard variant="kewps">
      <CardHeader className="bg-green-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-green-600" />
              KEW.PS-2: Store Issue Voucher
            </CardTitle>
            <CardDescription>Store Issue Voucher (Baucar Pengeluaran Stor)</CardDescription>
          </div>
          <ModernBadge variant="kewps">KEW.PS</ModernBadge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Header Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="issue-date">Issue Date</Label>
            <Input type="date" id="issue-date" defaultValue={initialData?.issueDate} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="issue-voucher-number">Issue Voucher Number</Label>
            <Input id="issue-voucher-number" placeholder="SIV-2025-001" defaultValue={initialData?.issueVoucherNumber} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="requisition-number">Requisition Number</Label>
            <Input id="requisition-number" placeholder="REQ-2025-001" defaultValue={initialData?.requisitionNumber} />
          </div>
        </div>

        <Separator />

        {/* Requesting Department */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Requesting Department</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="department-name">Department Name</Label>
              <Input id="department-name" placeholder="Human Resources Department" defaultValue={initialData?.departmentName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department-code">Department Code</Label>
              <Input id="department-code" placeholder="HR-001" defaultValue={initialData?.departmentCode} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost-center">Cost Center</Label>
              <Input id="cost-center" placeholder="CC-HR-001" defaultValue={initialData?.costCenter} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="requested-by">Requested By</Label>
              <Input id="requested-by" placeholder="Department Head Name" defaultValue={initialData?.requestedBy} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Items to Issue */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Package className="h-5 w-5 text-green-600" />
            Items to Issue
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="item-code">Item Code</Label>
              <Input id="item-code" placeholder="ITM-001" defaultValue={initialData?.itemCode} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="item-name">Item Name</Label>
              <Input id="item-name" placeholder="A4 Paper" defaultValue={initialData?.itemName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity-requested">Quantity Requested</Label>
              <Input type="number" id="quantity-requested" placeholder="0" defaultValue={initialData?.quantityRequested} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity-issued">Quantity Issued</Label>
              <Input type="number" id="quantity-issued" placeholder="0" defaultValue={initialData?.quantityIssued} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-price">Unit Price (RM)</Label>
              <Input type="number" step="0.01" id="unit-price" placeholder="0.00" defaultValue={initialData?.unitPrice} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="total-value">Total Value (RM)</Label>
              <Input type="number" step="0.01" id="total-value" placeholder="0.00" defaultValue={initialData?.totalValue} readOnly />
            </div>
          </div>
        </div>

        <Separator />

        {/* Purpose and Justification */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Purpose & Justification</h3>
          <div className="space-y-2">
            <Label htmlFor="purpose">Purpose of Issue</Label>
            <Textarea 
              id="purpose" 
              placeholder="Describe the purpose and justification for this issue..." 
              defaultValue={initialData?.purpose}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget-code">Budget Code</Label>
              <Input id="budget-code" placeholder="BDG-2025-001" defaultValue={initialData?.budgetCode} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-code">Project Code (if applicable)</Label>
              <Input id="project-code" placeholder="PRJ-2025-001" defaultValue={initialData?.projectCode} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Authorization */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <User className="h-5 w-5 text-green-600" />
            Authorization
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="issued-by">Issued By</Label>
              <Input id="issued-by" placeholder="Store Keeper Name" defaultValue={initialData?.issuedBy} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="received-by-dept">Received By (Department)</Label>
              <Input id="received-by-dept" placeholder="Receiving Officer Name" defaultValue={initialData?.receivedByDept} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="authorized-by">Authorized By</Label>
              <Input id="authorized-by" placeholder="Department Manager" defaultValue={initialData?.authorizedBy} />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={() => onSubmit({})} className="bg-green-600 hover:bg-green-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Issue Items
          </Button>
          <Button variant="outline">Check Stock</Button>
          <Button variant="outline">Print Voucher</Button>
        </div>
      </CardContent>
    </ModernCard>
  );
}

// KEW.PS-3: Stock Register
export function KEWPSForm3({ onSubmit, initialData }: { onSubmit: (data: any) => void, initialData?: any }) {
  return (
    <ModernCard variant="kewps">
      <CardHeader className="bg-green-50 border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-green-600" />
              KEW.PS-3: Stock Register
            </CardTitle>
            <CardDescription>Stock Register (Daftar Stok)</CardDescription>
          </div>
          <ModernBadge variant="kewps">KEW.PS</ModernBadge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {/* Register Information */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="register-period">Register Period</Label>
            <Select defaultValue={initialData?.registerPeriod}>
              <SelectTrigger>
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-date">Register Date</Label>
            <Input type="date" id="register-date" defaultValue={initialData?.registerDate} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-location">Store Location</Label>
            <Input id="store-location" placeholder="Main Store Building A" defaultValue={initialData?.storeLocation} />
          </div>
        </div>

        <Separator />

        {/* Stock Item Details */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <Package className="h-5 w-5 text-green-600" />
            Stock Item Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stock-item-code">Stock Item Code</Label>
              <Input id="stock-item-code" placeholder="STK-001" defaultValue={initialData?.stockItemCode} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock-item-name">Stock Item Name</Label>
              <Input id="stock-item-name" placeholder="Office Paper A4" defaultValue={initialData?.stockItemName} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="opening-balance">Opening Balance</Label>
              <Input type="number" id="opening-balance" placeholder="0" defaultValue={initialData?.openingBalance} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closing-balance">Closing Balance</Label>
              <Input type="number" id="closing-balance" placeholder="0" defaultValue={initialData?.closingBalance} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Movement Summary */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Stock Movement Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="total-receipts">Total Receipts</Label>
              <Input type="number" id="total-receipts" placeholder="0" defaultValue={initialData?.totalReceipts} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="total-issues">Total Issues</Label>
              <Input type="number" id="total-issues" placeholder="0" defaultValue={initialData?.totalIssues} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="adjustments">Adjustments</Label>
              <Input type="number" id="adjustments" placeholder="0" defaultValue={initialData?.adjustments} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Financial Summary */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Financial Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="opening-value">Opening Value (RM)</Label>
              <Input type="number" step="0.01" id="opening-value" placeholder="0.00" defaultValue={initialData?.openingValue} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="closing-value">Closing Value (RM)</Label>
              <Input type="number" step="0.01" id="closing-value" placeholder="0.00" defaultValue={initialData?.closingValue} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="average-cost">Average Unit Cost (RM)</Label>
              <Input type="number" step="0.01" id="average-cost" placeholder="0.00" defaultValue={initialData?.averageCost} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock-turnover">Stock Turnover Ratio</Label>
              <Input type="number" step="0.01" id="stock-turnover" placeholder="0.00" defaultValue={initialData?.stockTurnover} />
            </div>
          </div>
        </div>

        <Separator />

        {/* Register Maintenance */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Register Maintenance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="last-verification">Last Physical Verification</Label>
              <Input type="date" id="last-verification" defaultValue={initialData?.lastVerification} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="next-verification">Next Verification Due</Label>
              <Input type="date" id="next-verification" defaultValue={initialData?.nextVerification} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="register-officer">Register Officer</Label>
              <Input id="register-officer" placeholder="Store Keeper Name" defaultValue={initialData?.registerOfficer} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supervisor">Supervisor</Label>
              <Input id="supervisor" placeholder="Store Supervisor Name" defaultValue={initialData?.supervisor} />
            </div>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={() => onSubmit({})} className="bg-green-600 hover:bg-green-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Update Register
          </Button>
          <Button variant="outline">Generate Report</Button>
          <Button variant="outline">Export Data</Button>
        </div>
      </CardContent>
    </ModernCard>
  );
}

// Export all form components
export const KEWPSFormTemplates = {
  'KEW.PS-1': KEWPSForm1,
  'KEW.PS-2': KEWPSForm2,
  'KEW.PS-3': KEWPSForm3,
};