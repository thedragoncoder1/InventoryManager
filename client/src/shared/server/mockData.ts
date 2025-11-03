
import type { 
  Asset, 
  InventoryItem, 
  User, 
  Supplier, 
  AssetMovement,
  AssetInspection,
  AssetMaintenanceRecord 
} from "@shared/schema";

// Mock Users
export const mockUsers: User[] = [
  {
    id: 1,
    username: "admin",
    email: "admin@kewpa.gov.my",
    fullName: "System Administrator",
    role: "admin",
    permissions: ["create", "read", "update", "delete"],
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  },
  {
    id: 2,
    username: "asset_manager",
    email: "assets@kewpa.gov.my",
    fullName: "Asset Manager",
    role: "asset_manager",
    permissions: ["create", "read", "update"],
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  },
  {
    id: 3,
    username: "store_keeper",
    email: "store@kewpa.gov.my",
    fullName: "Store Keeper",
    role: "store_keeper",
    permissions: ["read", "update"],
    isActive: true,
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  }
];

// Mock Assets
export const mockAssets: Asset[] = [
  {
    id: 1,
    registrationNumber: "KEW.PA/2024/001",
    nationalCode: "MY2024001",
    name: "Dell OptiPlex Desktop Computer",
    assetTag: "COMP-001",
    category: "Peralatan dan Kelengkapan ICT",
    type: "Computing Equipment",
    description: "Dell OptiPlex 7090 Desktop with Intel i7 processor",
    serialNumber: "DL7090001",
    brand: "Dell",
    model: "OptiPlex 7090",
    originalPrice: "3500.00",
    currentValue: "2800.00",
    acquisitionMethod: "Pembelian",
    acquisitionDate: new Date("2024-01-15"),
    receivedDate: new Date("2024-01-20"),
    supplier: "Dell Malaysia",
    warrantyExpiry: new Date("2027-01-15"),
    location: "IT Department - Floor 3",
    department: "Information Technology",
    custodian: "Ahmad Rahman",
    condition: "Good",
    status: "Active",
    assetType: "capital",
    origin: "Luar Negara",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-20")
  },
  {
    id: 2,
    registrationNumber: "KEW.PA/2024/002",
    nationalCode: "MY2024002",
    name: "Office Chair Executive",
    assetTag: "FURN-001",
    category: "Perabot",
    type: "Office Furniture",
    description: "High-back executive leather office chair",
    serialNumber: "EC2024001",
    brand: "Ergonomic Plus",
    model: "Executive Pro",
    originalPrice: "850.00",
    currentValue: "680.00",
    acquisitionMethod: "Pembelian",
    acquisitionDate: new Date("2024-02-01"),
    receivedDate: new Date("2024-02-05"),
    supplier: "Office Furniture Sdn Bhd",
    warrantyExpiry: new Date("2026-02-01"),
    location: "Director Office - Floor 5",
    department: "Executive",
    custodian: "Siti Nurhaliza",
    condition: "Good",
    status: "Active",
    assetType: "capital",
    origin: "Tempatan",
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-05")
  },
  {
    id: 3,
    registrationNumber: "KEW.PA/2024/003",
    nationalCode: "MY2024003",
    name: "Toyota Camry",
    assetTag: "VEH-001",
    category: "Kenderaan",
    type: "Vehicle",
    description: "Toyota Camry 2.5L sedan for official use",
    serialNumber: "TC2024001",
    brand: "Toyota",
    model: "Camry 2.5L",
    originalPrice: "120000.00",
    currentValue: "95000.00",
    acquisitionMethod: "Pembelian",
    acquisitionDate: new Date("2024-03-01"),
    receivedDate: new Date("2024-03-10"),
    supplier: "UMW Toyota Motor",
    warrantyExpiry: new Date("2029-03-01"),
    location: "Motor Pool - Ground Floor",
    department: "Transport",
    custodian: "Encik Azman",
    condition: "New",
    status: "Active",
    assetType: "capital",
    origin: "Tempatan",
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-10")
  },
  {
    id: 4,
    registrationNumber: "KEW.PA/2024/004",
    nationalCode: "MY2024004",
    name: "HP LaserJet Printer",
    assetTag: "PRINT-001",
    category: "Peralatan dan Kelengkapan ICT",
    type: "Office Equipment",
    description: "HP LaserJet Pro 4025dn Network Printer",
    serialNumber: "HP4025001",
    brand: "HP",
    model: "LaserJet Pro 4025dn",
    originalPrice: "1200.00",
    currentValue: "960.00",
    acquisitionMethod: "Pembelian",
    acquisitionDate: new Date("2024-01-20"),
    receivedDate: new Date("2024-01-25"),
    supplier: "HP Malaysia",
    warrantyExpiry: new Date("2027-01-20"),
    location: "General Office - Floor 2",
    department: "Administration",
    custodian: "Faridah Ahmad",
    condition: "Good",
    status: "In Use",
    assetType: "capital",
    origin: "Luar Negara",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-25")
  },
  {
    id: 5,
    registrationNumber: "KEW.PA/2024/005",
    nationalCode: "MY2024005",
    name: "Air Conditioning Unit",
    assetTag: "AC-001",
    category: "Peralatan Elektrik",
    type: "HVAC Equipment",
    description: "Split type air conditioning unit 2.5HP",
    serialNumber: "AC2024001",
    brand: "Daikin",
    model: "FTK25TV1M",
    originalPrice: "2200.00",
    currentValue: "1760.00",
    acquisitionMethod: "Pembelian",
    acquisitionDate: new Date("2024-02-15"),
    receivedDate: new Date("2024-02-20"),
    supplier: "Daikin Malaysia",
    warrantyExpiry: new Date("2029-02-15"),
    location: "Conference Room A - Floor 3",
    department: "Facilities",
    custodian: "Maintenance Team",
    condition: "Good",
    status: "Active",
    assetType: "capital",
    origin: "Tempatan",
    createdAt: new Date("2024-02-15"),
    updatedAt: new Date("2024-02-20")
  }
];

// Mock Inventory Items
export const mockInventoryItems: InventoryItem[] = [
  {
    id: 1,
    name: "A4 Copy Paper",
    sku: "PAPER-A4-001",
    category: "Office Supplies",
    description: "80gsm white A4 copy paper, 500 sheets per ream",
    quantity: 150,
    price: "12.50",
    reorderLevel: 50,
    location: "Store Room A - Shelf 1",
    supplier: "Paper Supply Co.",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: 2,
    name: "Ballpoint Pen Blue",
    sku: "PEN-BLUE-001",
    category: "Office Supplies",
    description: "Blue ink ballpoint pen, medium tip",
    quantity: 25,
    price: "1.20",
    reorderLevel: 50,
    location: "Store Room A - Shelf 2",
    supplier: "Stationery World",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-20")
  },
  {
    id: 3,
    name: "Toner Cartridge HP",
    sku: "TONER-HP-001",
    category: "Electronics",
    description: "HP 26A Black Toner Cartridge for LaserJet Pro",
    quantity: 8,
    price: "180.00",
    reorderLevel: 5,
    location: "Store Room B - Shelf 1",
    supplier: "HP Malaysia",
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-25")
  },
  {
    id: 4,
    name: "USB Flash Drive 32GB",
    sku: "USB-32GB-001",
    category: "Electronics",
    description: "32GB USB 3.0 flash drive",
    quantity: 0,
    price: "25.00",
    reorderLevel: 10,
    location: "Store Room B - Shelf 2",
    supplier: "Tech Supplies",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-02-01")
  },
  {
    id: 5,
    name: "Whiteboard Marker",
    sku: "MARKER-WB-001",
    category: "Office Supplies",
    description: "Dry erase whiteboard marker, assorted colors",
    quantity: 35,
    price: "3.50",
    reorderLevel: 20,
    location: "Store Room A - Shelf 3",
    supplier: "Stationery World",
    createdAt: new Date("2024-01-08"),
    updatedAt: new Date("2024-01-30")
  },
  {
    id: 6,
    name: "Stapler Heavy Duty",
    sku: "STAPLER-HD-001",
    category: "Office Supplies",
    description: "Heavy duty stapler for up to 50 sheets",
    quantity: 12,
    price: "45.00",
    reorderLevel: 5,
    location: "Store Room A - Shelf 4",
    supplier: "Office Equipment Co.",
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-28")
  }
];

// Mock Suppliers
export const mockSuppliers: Supplier[] = [
  {
    id: 1,
    name: "Dell Malaysia",
    code: "DELL-MY",
    contactPerson: "John Lim",
    email: "sales@dell.com.my",
    phone: "+603-2123-4567",
    address: "Level 8, Menara Citibank, 165 Jalan Ampang, 50450 Kuala Lumpur",
    category: "ICT Equipment",
    status: "active",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  },
  {
    id: 2,
    name: "Office Furniture Sdn Bhd",
    code: "OFFURN-MY",
    contactPerson: "Siti Rahman",
    email: "sales@officefurniture.com.my",
    phone: "+603-7890-1234",
    address: "No. 15, Jalan Industri 2, Kawasan Perindustrian Bukit Jelutong, 40150 Shah Alam",
    category: "Furniture",
    status: "active",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  },
  {
    id: 3,
    name: "Paper Supply Co.",
    code: "PAPER-SUP",
    contactPerson: "Ahmad Nasir",
    email: "orders@papersupply.com.my",
    phone: "+603-5566-7788",
    address: "Lot 123, Jalan Perdagangan 3, Taman Perindustrian Puchong, 47100 Puchong",
    category: "Office Supplies",
    status: "active",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01")
  }
];

// Mock Asset Movements
export const mockAssetMovements: AssetMovement[] = [
  {
    id: 1,
    assetId: 1,
    type: "transfer",
    fromLocation: "Store Room",
    toLocation: "IT Department - Floor 3",
    requestedBy: "Ahmad Rahman",
    approvedBy: "IT Manager",
    reason: "Initial deployment to IT department",
    status: "approved",
    movementDate: new Date("2024-01-20"),
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20")
  },
  {
    id: 2,
    assetId: 3,
    type: "maintenance",
    fromLocation: "Motor Pool - Ground Floor",
    toLocation: "Service Center",
    requestedBy: "Encik Azman",
    approvedBy: "Transport Manager",
    reason: "Scheduled maintenance service",
    status: "pending",
    movementDate: new Date("2024-03-15"),
    createdAt: new Date("2024-03-10"),
    updatedAt: new Date("2024-03-10")
  }
];

// Mock Asset Inspections
export const mockAssetInspections: AssetInspection[] = [
  {
    id: 1,
    assetId: 1,
    inspectorName: "Technical Officer",
    inspectionDate: new Date("2024-02-01"),
    condition: "Good",
    notes: "Computer is functioning well, all components working properly",
    status: "completed",
    nextInspectionDate: new Date("2024-08-01"),
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01")
  },
  {
    id: 2,
    assetId: 3,
    inspectorName: "Vehicle Inspector",
    inspectionDate: new Date("2024-03-01"),
    condition: "New",
    notes: "New vehicle inspection completed, all systems operational",
    status: "completed",
    nextInspectionDate: new Date("2024-09-01"),
    createdAt: new Date("2024-03-01"),
    updatedAt: new Date("2024-03-01")
  }
];

// Mock Maintenance Records
export const mockMaintenanceRecords: AssetMaintenanceRecord[] = [
  {
    id: 1,
    assetId: 4,
    type: "preventive",
    description: "Regular cleaning and toner replacement",
    scheduledDate: new Date("2024-02-15"),
    completedDate: new Date("2024-02-15"),
    cost: "50.00",
    technician: "Maintenance Team",
    status: "completed",
    notes: "Printer cleaned and new toner installed",
    nextMaintenanceDate: new Date("2024-05-15"),
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-15")
  },
  {
    id: 2,
    assetId: 5,
    type: "preventive",
    description: "Air conditioning unit servicing",
    scheduledDate: new Date("2024-03-20"),
    completedDate: null,
    cost: "120.00",
    technician: "HVAC Specialist",
    status: "scheduled",
    notes: "Quarterly AC maintenance service",
    nextMaintenanceDate: new Date("2024-06-20"),
    createdAt: new Date("2024-03-15"),
    updatedAt: new Date("2024-03-15")
  }
];

// Export all mock data
// Export aliases for compatibility
export const mockInventory = mockInventoryItems;

export const mockData = {
  users: mockUsers,
  assets: mockAssets,
  inventory: mockInventoryItems,
  suppliers: mockSuppliers,
  movements: mockAssetMovements,
  inspections: mockAssetInspections,
  maintenance: mockMaintenanceRecords
};
