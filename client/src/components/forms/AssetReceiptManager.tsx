
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Calendar, FileText, Package, Truck, User, Check, X, AlertTriangle } from 'lucide-react';

interface AssetReceiptData {
  id: string;
  referenceNumber: string;
  supplierInfo: {
    name: string;
    address: string;
    agentName?: string;
  };
  orderInfo: {
    governmentOrder: string;
    orderDate: string;
    contractNumber: string;
    approvalDate: string;
  };
  deliveryInfo: {
    deliveryNote: string;
    deliveryDate: string;
    transportCompany: string;
    vehicleNumber: string;
  };
  assets: Array<{
    assetCode: string;
    description: string;
    quantityOrdered: number;
    quantityDelivered: number;
    quantityReceived: number;
    quantityRejected?: number;
    variance?: number;
    rejectionReason?: string;
    remarks?: string;
  }>;
  receivingOfficer: {
    name: string;
    position: string;
    department: string;
    signature: string;
    date: string;
  };
  technicalOfficer?: {
    name: string;
    position: string;
    department: string;
    signature: string;
    date: string;
  };
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  formType: 'KEW.PA-1' | 'KEW.PA-2';
}

export default function AssetReceiptManager() {
  const [receipts, setReceipts] = useState<AssetReceiptData[]>([]);
  const [selectedReceipt, setSelectedReceipt] = useState<AssetReceiptData | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState('list');

  // Initialize with sample data
  useEffect(() => {
    const sampleReceipts: AssetReceiptData[] = [
      {
        id: '1',
        referenceNumber: '001/2018',
        supplierInfo: {
          name: 'Syarikat Daya Maju S/B',
          address: 'No.1 Jalan SS3, 13000 S.Alam Selangor'
        },
        orderInfo: {
          governmentOrder: 'LO00000731',
          orderDate: '15/06/2018',
          contractNumber: 'AC007',
          approvalDate: '20/06/2018'
        },
        deliveryInfo: {
          deliveryNote: 'DN001',
          deliveryDate: '21/06/2018',
          transportCompany: 'Express Logistics',
          vehicleNumber: 'WWV685'
        },
        assets: [
          {
            assetCode: '5610170300000000',
            description: 'Meja Tulis Kayu 2 Warna',
            quantityOrdered: 20,
            quantityDelivered: 20,
            quantityReceived: 20,
            remarks: 'In good condition'
          }
        ],
        receivingOfficer: {
          name: 'Roslan b. Aziz',
          position: 'Pembantu Tadbir',
          department: 'Perbendaharaan Malaysia',
          signature: 'R.Aziz',
          date: '21/06/2018'
        },
        status: 'approved',
        formType: 'KEW.PA-1'
      },
      {
        id: '2',
        referenceNumber: '0001/2018',
        supplierInfo: {
          name: 'SAI S/B',
          address: 'No.22, Jln. Bunga Raya, 36000 KL'
        },
        orderInfo: {
          governmentOrder: 'LO00002531',
          orderDate: '05/07/2018',
          contractNumber: 'A7542',
          approvalDate: '10/07/2018'
        },
        deliveryInfo: {
          deliveryNote: 'WP4521',
          deliveryDate: '11/07/2018',
          transportCompany: 'Fast Delivery',
          vehicleNumber: 'WWV685'
        },
        assets: [
          {
            assetCode: '5610170300000000',
            description: 'Meja Tulis Kayu 2 Warna',
            quantityOrdered: 20,
            quantityDelivered: 20,
            quantityReceived: 15,
            quantityRejected: 3,
            variance: 2,
            rejectionReason: 'Kaki meja patah',
            remarks: 'Dalam DO 20 unit yang dihantar hanya 18 unit sahaja'
          }
        ],
        receivingOfficer: {
          name: 'Kamal b. Azlee',
          position: 'Pembantu Tadbir',
          department: 'Perbendaharaan Malaysia',
          signature: 'K.Azlee',
          date: '11/07/2018'
        },
        status: 'pending',
        formType: 'KEW.PA-2'
      }
    ];
    setReceipts(sampleReceipts);
  }, []);

  const createNewReceipt = () => {
    const newReceipt: AssetReceiptData = {
      id: Date.now().toString(),
      referenceNumber: `${String(receipts.length + 1).padStart(3, '0')}/2024`,
      supplierInfo: { name: '', address: '' },
      orderInfo: { governmentOrder: '', orderDate: '', contractNumber: '', approvalDate: '' },
      deliveryInfo: { deliveryNote: '', deliveryDate: '', transportCompany: '', vehicleNumber: '' },
      assets: [],
      receivingOfficer: { name: '', position: '', department: '', signature: '', date: '' },
      status: 'draft',
      formType: 'KEW.PA-1'
    };
    setSelectedReceipt(newReceipt);
    setIsCreating(true);
    setActiveTab('form');
  };

  const saveReceipt = () => {
    if (selectedReceipt) {
      if (isCreating) {
        setReceipts([...receipts, selectedReceipt]);
        setIsCreating(false);
      } else {
        setReceipts(receipts.map(r => r.id === selectedReceipt.id ? selectedReceipt : r));
      }
      setActiveTab('list');
    }
  };

  const addAssetToReceipt = () => {
    if (selectedReceipt) {
      const newAsset = {
        assetCode: '',
        description: '',
        quantityOrdered: 0,
        quantityDelivered: 0,
        quantityReceived: 0
      };
      setSelectedReceipt({
        ...selectedReceipt,
        assets: [...selectedReceipt.assets, newAsset]
      });
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; icon: React.ReactNode }> = {
      draft: { variant: 'secondary', icon: <FileText className="w-3 h-3" /> },
      pending: { variant: 'outline', icon: <AlertTriangle className="w-3 h-3" /> },
      approved: { variant: 'default', icon: <Check className="w-3 h-3" /> },
      rejected: { variant: 'destructive', icon: <X className="w-3 h-3" /> }
    };
    
    return (
      <Badge variant={variants[status]?.variant} className="flex items-center gap-1">
        {variants[status]?.icon}
        {status.toUpperCase()}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Asset Receipt Management</h1>
              <p className="text-gray-600">KEW.PA-1 & KEW.PA-2 Digital Forms</p>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="list">Receipt List</TabsTrigger>
            <TabsTrigger value="form">Receipt Form</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="list" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Asset Receipts</h2>
              <Button onClick={createNewReceipt} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                <Package className="w-4 h-4 mr-2" />
                New Receipt
              </Button>
            </div>

            <div className="grid gap-4">
              {receipts.map((receipt) => (
                <Card key={receipt.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => { setSelectedReceipt(receipt); setIsCreating(false); setActiveTab('form'); }}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-semibold text-lg">{receipt.formType} - {receipt.referenceNumber}</h3>
                          {getStatusBadge(receipt.status)}
                        </div>
                        <p className="text-gray-600">
                          <strong>Supplier:</strong> {receipt.supplierInfo.name}
                        </p>
                        <p className="text-gray-600">
                          <strong>Order:</strong> {receipt.orderInfo.governmentOrder} | 
                          <strong> Assets:</strong> {receipt.assets.length} items
                        </p>
                        <p className="text-sm text-gray-500">
                          Officer: {receipt.receivingOfficer.name} | Date: {receipt.receivingOfficer.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{receipt.formType}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="form" className="space-y-6">
            {selectedReceipt && (
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>
                      {isCreating ? 'New Asset Receipt' : `Edit Receipt - ${selectedReceipt.referenceNumber}`}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setActiveTab('list')}>Cancel</Button>
                      <Button onClick={saveReceipt} className="bg-gradient-to-r from-green-600 to-green-700">
                        Save Receipt
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Label className="text-base font-semibold">Form Type & Reference</Label>
                      <Select 
                        value={selectedReceipt.formType} 
                        onValueChange={(value: 'KEW.PA-1' | 'KEW.PA-2') => 
                          setSelectedReceipt({...selectedReceipt, formType: value})
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="KEW.PA-1">KEW.PA-1 (Asset Receipt)</SelectItem>
                          <SelectItem value="KEW.PA-2">KEW.PA-2 (Asset Rejection)</SelectItem>
                        </SelectContent>
                      </Select>
                      <Input
                        placeholder="Reference Number"
                        value={selectedReceipt.referenceNumber}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          referenceNumber: e.target.value
                        })}
                      />
                    </div>
                    <div className="space-y-4">
                      <Label className="text-base font-semibold">Status</Label>
                      <Select 
                        value={selectedReceipt.status} 
                        onValueChange={(value: any) => 
                          setSelectedReceipt({...selectedReceipt, status: value})
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="draft">Draft</SelectItem>
                          <SelectItem value="pending">Pending Approval</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Supplier Information */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Supplier Information
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Supplier Name"
                        value={selectedReceipt.supplierInfo.name}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          supplierInfo: { ...selectedReceipt.supplierInfo, name: e.target.value }
                        })}
                      />
                      <Input
                        placeholder="Agent Name (Optional)"
                        value={selectedReceipt.supplierInfo.agentName || ''}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          supplierInfo: { ...selectedReceipt.supplierInfo, agentName: e.target.value }
                        })}
                      />
                    </div>
                    <Textarea
                      placeholder="Supplier Address"
                      value={selectedReceipt.supplierInfo.address}
                      onChange={(e) => setSelectedReceipt({
                        ...selectedReceipt,
                        supplierInfo: { ...selectedReceipt.supplierInfo, address: e.target.value }
                      })}
                    />
                  </div>

                  {/* Order Information */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      Order Information
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Government Order Number"
                        value={selectedReceipt.orderInfo.governmentOrder}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          orderInfo: { ...selectedReceipt.orderInfo, governmentOrder: e.target.value }
                        })}
                      />
                      <Input
                        type="date"
                        placeholder="Order Date"
                        value={selectedReceipt.orderInfo.orderDate}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          orderInfo: { ...selectedReceipt.orderInfo, orderDate: e.target.value }
                        })}
                      />
                      <Input
                        placeholder="Contract Number"
                        value={selectedReceipt.orderInfo.contractNumber}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          orderInfo: { ...selectedReceipt.orderInfo, contractNumber: e.target.value }
                        })}
                      />
                      <Input
                        type="date"
                        placeholder="Approval Date"
                        value={selectedReceipt.orderInfo.approvalDate}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          orderInfo: { ...selectedReceipt.orderInfo, approvalDate: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  {/* Delivery Information */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Delivery Information
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Delivery Note Number"
                        value={selectedReceipt.deliveryInfo.deliveryNote}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          deliveryInfo: { ...selectedReceipt.deliveryInfo, deliveryNote: e.target.value }
                        })}
                      />
                      <Input
                        type="date"
                        placeholder="Delivery Date"
                        value={selectedReceipt.deliveryInfo.deliveryDate}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          deliveryInfo: { ...selectedReceipt.deliveryInfo, deliveryDate: e.target.value }
                        })}
                      />
                      <Input
                        placeholder="Transport Company"
                        value={selectedReceipt.deliveryInfo.transportCompany}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          deliveryInfo: { ...selectedReceipt.deliveryInfo, transportCompany: e.target.value }
                        })}
                      />
                      <Input
                        placeholder="Vehicle Number"
                        value={selectedReceipt.deliveryInfo.vehicleNumber}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          deliveryInfo: { ...selectedReceipt.deliveryInfo, vehicleNumber: e.target.value }
                        })}
                      />
                    </div>
                  </div>

                  {/* Assets */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <Label className="text-base font-semibold flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        Assets
                      </Label>
                      <Button variant="outline" onClick={addAssetToReceipt}>
                        Add Asset
                      </Button>
                    </div>
                    <div className="space-y-4">
                      {selectedReceipt.assets.map((asset, index) => (
                        <Card key={index} className="p-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <Input
                              placeholder="Asset Code"
                              value={asset.assetCode}
                              onChange={(e) => {
                                const newAssets = [...selectedReceipt.assets];
                                newAssets[index].assetCode = e.target.value;
                                setSelectedReceipt({...selectedReceipt, assets: newAssets});
                              }}
                            />
                            <Input
                              placeholder="Description"
                              value={asset.description}
                              onChange={(e) => {
                                const newAssets = [...selectedReceipt.assets];
                                newAssets[index].description = e.target.value;
                                setSelectedReceipt({...selectedReceipt, assets: newAssets});
                              }}
                            />
                            <Input
                              type="number"
                              placeholder="Qty Ordered"
                              value={asset.quantityOrdered}
                              onChange={(e) => {
                                const newAssets = [...selectedReceipt.assets];
                                newAssets[index].quantityOrdered = parseInt(e.target.value) || 0;
                                setSelectedReceipt({...selectedReceipt, assets: newAssets});
                              }}
                            />
                            <Input
                              type="number"
                              placeholder="Qty Delivered"
                              value={asset.quantityDelivered}
                              onChange={(e) => {
                                const newAssets = [...selectedReceipt.assets];
                                newAssets[index].quantityDelivered = parseInt(e.target.value) || 0;
                                setSelectedReceipt({...selectedReceipt, assets: newAssets});
                              }}
                            />
                            <Input
                              type="number"
                              placeholder="Qty Received"
                              value={asset.quantityReceived}
                              onChange={(e) => {
                                const newAssets = [...selectedReceipt.assets];
                                newAssets[index].quantityReceived = parseInt(e.target.value) || 0;
                                setSelectedReceipt({...selectedReceipt, assets: newAssets});
                              }}
                            />
                            {selectedReceipt.formType === 'KEW.PA-2' && (
                              <Input
                                type="number"
                                placeholder="Qty Rejected"
                                value={asset.quantityRejected || 0}
                                onChange={(e) => {
                                  const newAssets = [...selectedReceipt.assets];
                                  newAssets[index].quantityRejected = parseInt(e.target.value) || 0;
                                  setSelectedReceipt({...selectedReceipt, assets: newAssets});
                                }}
                              />
                            )}
                          </div>
                          {selectedReceipt.formType === 'KEW.PA-2' && (
                            <div className="mt-4 space-y-2">
                              <Input
                                placeholder="Rejection Reason"
                                value={asset.rejectionReason || ''}
                                onChange={(e) => {
                                  const newAssets = [...selectedReceipt.assets];
                                  newAssets[index].rejectionReason = e.target.value;
                                  setSelectedReceipt({...selectedReceipt, assets: newAssets});
                                }}
                              />
                            </div>
                          )}
                          <Textarea
                            className="mt-2"
                            placeholder="Remarks"
                            value={asset.remarks || ''}
                            onChange={(e) => {
                              const newAssets = [...selectedReceipt.assets];
                              newAssets[index].remarks = e.target.value;
                              setSelectedReceipt({...selectedReceipt, assets: newAssets});
                            }}
                          />
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Officer Information */}
                  <div className="space-y-6">
                    <Label className="text-base font-semibold">Receiving Officer</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        placeholder="Officer Name"
                        value={selectedReceipt.receivingOfficer.name}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          receivingOfficer: { ...selectedReceipt.receivingOfficer, name: e.target.value }
                        })}
                      />
                      <Input
                        placeholder="Position"
                        value={selectedReceipt.receivingOfficer.position}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          receivingOfficer: { ...selectedReceipt.receivingOfficer, position: e.target.value }
                        })}
                      />
                      <Input
                        placeholder="Department"
                        value={selectedReceipt.receivingOfficer.department}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          receivingOfficer: { ...selectedReceipt.receivingOfficer, department: e.target.value }
                        })}
                      />
                      <Input
                        type="date"
                        placeholder="Date"
                        value={selectedReceipt.receivingOfficer.date}
                        onChange={(e) => setSelectedReceipt({
                          ...selectedReceipt,
                          receivingOfficer: { ...selectedReceipt.receivingOfficer, date: e.target.value }
                        })}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Receipts</p>
                      <p className="text-2xl font-bold text-blue-600">{receipts.length}</p>
                    </div>
                    <FileText className="w-8 h-8 text-blue-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Approved</p>
                      <p className="text-2xl font-bold text-green-600">
                        {receipts.filter(r => r.status === 'approved').length}
                      </p>
                    </div>
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Pending</p>
                      <p className="text-2xl font-bold text-orange-600">
                        {receipts.filter(r => r.status === 'pending').length}
                      </p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-orange-500" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
