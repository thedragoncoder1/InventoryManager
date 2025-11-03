
export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'manager' | 'staff' | 'visitor';
  department?: string;
  fullName?: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Asset {
  id: string;
  registrationNumber: string;
  category: string;
  subcategory?: string;
  description: string;
  serialNumber?: string;
  brand?: string;
  model?: string;
  purchaseDate?: string;
  purchasePrice?: number;
  currentValue?: number;
  conditionRating: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Damaged';
  location?: string;
  department?: string;
  responsibleOfficer?: string;
  custodian?: string;
  status: 'Active' | 'Inactive' | 'Under Repair' | 'Disposed' | 'Lost' | 'Stolen';
  qrCode?: string;
  barcode?: string;
  photos?: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  subcategory?: string;
  description?: string;
  unitOfMeasure: string;
  quantity: number;
  reservedQuantity: number;
  unitPrice?: number;
  reorderLevel: number;
  maximumStock?: number;
  location?: string;
  binLocation?: string;
  expiryDate?: string;
  batchNumber?: string;
  status: 'Active' | 'Inactive' | 'Discontinued';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  code: string;
  registrationNumber?: string;
  contactPerson?: string;
  designation?: string;
  email?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country: string;
  paymentTerms: number;
  rating?: number;
  status: 'Active' | 'Inactive' | 'Blacklisted';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssetMovement {
  id: string;
  assetId: string;
  movementType: 'Transfer' | 'Loan' | 'Return' | 'Maintenance' | 'Disposal';
  referenceNumber?: string;
  fromLocation?: string;
  toLocation?: string;
  fromDepartment?: string;
  toDepartment?: string;
  fromOfficer?: string;
  toOfficer?: string;
  reason?: string;
  approvedBy?: string;
  approvedDate?: string;
  movementDate: string;
  expectedReturnDate?: string;
  actualReturnDate?: string;
  conditionBefore?: string;
  conditionAfter?: string;
  status: 'Pending' | 'Approved' | 'In Transit' | 'Completed' | 'Cancelled';
  notes?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalAssets: number;
  totalInventory: number;
  totalValue: number;
  lowStockItems: number;
  recentAssets: number;
  pendingMovements: number;
  activeUsers: number;
  totalSuppliers: number;
}
