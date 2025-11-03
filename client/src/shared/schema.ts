import { z } from "zod";
import { pgTable, serial, text, integer, boolean, timestamp, real, json } from "drizzle-orm/pg-core";

// User schema
export const insertUserSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email format"),
  passwordHash: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["admin", "manager", "staff", "visitor"]).default("staff"),
  fullName: z.string().min(2, "Full name is required"),
  department: z.string().optional(),
  isActive: z.boolean().default(true)
});

export const updateUserSchema = insertUserSchema.partial();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpdateUser = z.infer<typeof updateUserSchema>;

// Asset schema with KEW.PA compliance
export const insertAssetSchema = z.object({
  assetTag: z.string().min(1, "Asset tag is required"),
  name: z.string().min(1, "Asset name is required"),
  description: z.string().min(1, "Description is required"),
  category: z.enum([
    "Computer Equipment",
    "Office Equipment", 
    "Furniture",
    "Vehicle",
    "Machinery",
    "Building",
    "Land",
    "Other"
  ]),
  subcategory: z.string().optional(),
  brand: z.string().optional(),
  model: z.string().optional(),
  serialNumber: z.string().optional(),
  specifications: z.string().optional(),
  purchaseDate: z.string().optional(),
  purchasePrice: z.number().min(0).optional(),
  currentValue: z.number().min(0).optional(),
  depreciationRate: z.number().min(0).max(100).optional(),
  condition: z.enum(["Excellent", "Good", "Fair", "Poor", "Damaged"]).default("Good"),
  status: z.enum(["Active", "Inactive", "Maintenance", "Disposed", "Lost"]).default("Active"),
  location: z.string().optional(),
  building: z.string().optional(),
  floor: z.string().optional(),
  room: z.string().optional(),
  department: z.string().optional(),
  responsibleOfficer: z.string().optional(),
  custodian: z.string().optional(),
  supplierId: z.number().optional(),
  warrantyStart: z.string().optional(),
  warrantyEnd: z.string().optional(),
  lastInspectionDate: z.string().optional(),
  nextInspectionDate: z.string().optional(),
  maintenanceSchedule: z.string().optional(),
  insurancePolicy: z.string().optional(),
  insuranceValue: z.number().min(0).optional(),
  fundingSource: z.string().optional(),
  acquisitionMethod: z.enum(["Purchase", "Grant", "Donation", "Transfer"]).optional(),
  disposalDate: z.string().optional(),
  disposalMethod: z.string().optional(),
  disposalValue: z.number().min(0).optional(),
  notes: z.string().optional(),
  qrCode: z.string().optional(),
  barcode: z.string().optional(),
  imageUrl: z.string().optional(),
  kewpaForm: z.string().optional(),
  kewpaReference: z.string().optional()
});

export const updateAssetSchema = insertAssetSchema.partial();

export type InsertAsset = z.infer<typeof insertAssetSchema>;
export type UpdateAsset = z.infer<typeof updateAssetSchema>;

// Inventory schema with KEW.PS compliance
export const insertInventoryItemSchema = z.object({
  sku: z.string().min(1, "SKU is required"),
  name: z.string().min(1, "Item name is required"),
  description: z.string().optional(),
  category: z.enum([
    "Office Supplies",
    "Stationery", 
    "IT Supplies",
    "Maintenance Supplies",
    "Cleaning Supplies",
    "Medical Supplies",
    "Safety Equipment",
    "Raw Materials",
    "Other"
  ]),
  subcategory: z.string().optional(),
  unitOfMeasure: z.string().default("piece"),
  quantity: z.number().min(0, "Quantity cannot be negative"),
  reservedQuantity: z.number().min(0).default(0),
  price: z.number().min(0, "Price cannot be negative"),
  totalValue: z.number().min(0).optional(),
  reorderLevel: z.number().min(0).default(10),
  maximumStock: z.number().min(0).optional(),
  location: z.string().optional(),
  binLocation: z.string().optional(),
  supplierId: z.number().optional(),
  supplierPartNumber: z.string().optional(),
  expiryDate: z.string().optional(),
  batchNumber: z.string().optional(),
  manufacturingDate: z.string().optional(),
  lastCountDate: z.string().optional(),
  nextCountDate: z.string().optional(),
  abcClassification: z.enum(["A", "B", "C"]).optional(),
  status: z.enum(["Active", "Inactive", "Discontinued", "Quarantined"]).default("Active"),
  notes: z.string().optional(),
  qrCode: z.string().optional(),
  barcode: z.string().optional(),
  imageUrl: z.string().optional(),
  kewpsForm: z.string().optional(),
  kewpsReference: z.string().optional()
});

export const updateInventoryItemSchema = insertInventoryItemSchema.partial();

export type InsertInventoryItem = z.infer<typeof insertInventoryItemSchema>;
export type UpdateInventoryItem = z.infer<typeof updateInventoryItemSchema>;

// Supplier schema
export const insertSupplierSchema = z.object({
  name: z.string().min(1, "Supplier name is required"),
  code: z.string().optional(),
  contactPerson: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().default("Malaysia"),
  taxId: z.string().optional(),
  registrationNumber: z.string().optional(),
  paymentTerms: z.string().optional(),
  creditLimit: z.number().min(0).optional(),
  category: z.enum([
    "IT Equipment",
    "Office Supplies",
    "Maintenance",
    "Furniture",
    "Services",
    "Utilities",
    "Other"
  ]).optional(),
  status: z.enum(["Active", "Inactive", "Suspended"]).default("Active"),
  rating: z.number().min(1).max(5).optional(),
  notes: z.string().optional(),
  isPreferred: z.boolean().default(false)
});

export const updateSupplierSchema = insertSupplierSchema.partial();

export type InsertSupplier = z.infer<typeof insertSupplierSchema>;
export type UpdateSupplier = z.infer<typeof updateSupplierSchema>;

// Movement schema
export const insertMovementSchema = z.object({
  assetId: z.number().min(1, "Asset ID is required"),
  type: z.enum(["transfer", "loan", "return", "maintenance", "disposal"]),
  fromLocation: z.string().optional(),
  toLocation: z.string().optional(),
  fromDepartment: z.string().optional(),
  toDepartment: z.string().optional(),
  fromResponsible: z.string().optional(),
  toResponsible: z.string().optional(),
  requestedBy: z.string().min(1, "Requested by is required"),
  approvedBy: z.string().optional(),
  requestDate: z.string().optional(),
  approvalDate: z.string().optional(),
  completedDate: z.string().optional(),
  expectedReturnDate: z.string().optional(),
  actualReturnDate: z.string().optional(),
  purpose: z.string().optional(),
  condition: z.enum(["Excellent", "Good", "Fair", "Poor", "Damaged"]).optional(),
  status: z.enum(["pending", "approved", "rejected", "completed", "cancelled"]).default("pending"),
  notes: z.string().optional(),
  kewpaForm: z.string().optional(),
  referenceNumber: z.string().optional()
});

export const updateMovementSchema = insertMovementSchema.partial();

export type InsertMovement = z.infer<typeof insertMovementSchema>;
export type UpdateMovement = z.infer<typeof updateMovementSchema>;

// Inspection schema
export const insertInspectionSchema = z.object({
  assetId: z.number().min(1, "Asset ID is required"),
  inspectionDate: z.string().min(1, "Inspection date is required"),
  inspectorName: z.string().min(1, "Inspector name is required"),
  inspectionType: z.enum(["routine", "maintenance", "damage_assessment", "disposal"]),
  condition: z.enum(["Excellent", "Good", "Fair", "Poor", "Damaged"]),
  functionalStatus: z.enum(["fully_functional", "partially_functional", "non_functional"]),
  findings: z.string().optional(),
  recommendations: z.string().optional(),
  nextInspectionDate: z.string().optional(),
  status: z.enum(["completed", "pending_review", "action_required"]).default("completed"),
  kewpaForm: z.string().default("KEW.PA-11"),
  referenceNumber: z.string().optional()
});

export const updateInspectionSchema = insertInspectionSchema.partial();

export type InsertInspection = z.infer<typeof insertInspectionSchema>;
export type UpdateInspection = z.infer<typeof updateInspectionSchema>;

// Maintenance schema  
export const insertMaintenanceSchema = z.object({
  assetId: z.number().min(1, "Asset ID is required"),
  maintenanceDate: z.string().min(1, "Maintenance date is required"),
  maintenanceType: z.enum(["preventive", "corrective", "emergency", "upgrade"]),
  description: z.string().min(1, "Description is required"),
  performedBy: z.string().min(1, "Performed by is required"),
  cost: z.number().min(0).optional(),
  supplierService: z.string().optional(),
  partsReplaced: z.string().optional(),
  workCompleted: z.string().optional(),
  nextMaintenanceDate: z.string().optional(),
  status: z.enum(["scheduled", "in_progress", "completed", "cancelled"]).default("completed"),
  warrantyAffected: z.boolean().default(false),
  kewpaForm: z.string().default("KEW.PA-15"),
  referenceNumber: z.string().optional()
});

export const updateMaintenanceSchema = insertMaintenanceSchema.partial();

export type InsertMaintenance = z.infer<typeof insertMaintenanceSchema>;
export type UpdateMaintenance = z.infer<typeof updateMaintenanceSchema>;

// Dashboard widget schema
export const insertWidgetSchema = z.object({
  type: z.enum(["stat", "chart", "list", "table"]),
  title: z.string().min(1, "Widget title is required"),
  config: z.record(z.any()),
  position: z.object({
    x: z.number(),
    y: z.number(),
    w: z.number(),
    h: z.number()
  }),
  dashboardId: z.string().optional(),
  isVisible: z.boolean().default(true)
});

export const updateWidgetSchema = insertWidgetSchema.partial();

export type InsertWidget = z.infer<typeof insertWidgetSchema>;
export type UpdateWidget = z.infer<typeof updateWidgetSchema>;

// =========== PHASE 1: ADVANCED FEATURES ===========

// IoT Sensor Device schema
export const insertIoTSensorSchema = z.object({
  deviceId: z.string().min(1, "Device ID is required"),
  deviceName: z.string().min(1, "Device name is required"),
  deviceType: z.enum(["temperature", "humidity", "pressure", "motion", "vibration", "gps", "rfid_reader", "weight", "light", "other"]),
  assetId: z.number().optional(),
  inventoryId: z.number().optional(),
  location: z.string().optional(),
  manufacturer: z.string().optional(),
  model: z.string().optional(),
  firmwareVersion: z.string().optional(),
  ipAddress: z.string().optional(),
  macAddress: z.string().optional(),
  status: z.enum(["active", "inactive", "maintenance", "error"]).default("active"),
  lastCommunication: z.string().optional(),
  batteryLevel: z.number().min(0).max(100).optional(),
  configuration: z.record(z.any()).optional(),
  alertThresholds: z.object({
    min: z.number().optional(),
    max: z.number().optional(),
    critical: z.boolean().optional()
  }).optional(),
  notes: z.string().optional()
});

export const updateIoTSensorSchema = insertIoTSensorSchema.partial();

export type InsertIoTSensor = z.infer<typeof insertIoTSensorSchema>;
export type UpdateIoTSensor = z.infer<typeof updateIoTSensorSchema>;

// IoT Sensor Reading schema
export const insertSensorReadingSchema = z.object({
  sensorId: z.number().min(1, "Sensor ID is required"),
  readingType: z.string().min(1, "Reading type is required"),
  value: z.number(),
  unit: z.string().min(1, "Unit is required"),
  timestamp: z.string().min(1, "Timestamp is required"),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  altitude: z.number().optional(),
  quality: z.enum(["good", "fair", "poor"]).default("good"),
  alertTriggered: z.boolean().default(false),
  alertLevel: z.enum(["info", "warning", "critical"]).optional(),
  metadata: z.record(z.any()).optional()
});

export const updateSensorReadingSchema = insertSensorReadingSchema.partial();

export type InsertSensorReading = z.infer<typeof insertSensorReadingSchema>;
export type UpdateSensorReading = z.infer<typeof updateSensorReadingSchema>;

// GPS/RFID Telemetry schema
export const insertTelemetrySchema = z.object({
  assetId: z.number().optional(),
  inventoryId: z.number().optional(),
  trackingType: z.enum(["gps", "rfid", "bluetooth", "wifi", "manual"]),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  altitude: z.number().optional(),
  accuracy: z.number().optional(),
  speed: z.number().optional(),
  heading: z.number().min(0).max(360).optional(),
  rfidTag: z.string().optional(),
  beaconId: z.string().optional(),
  location: z.string().optional(),
  building: z.string().optional(),
  floor: z.string().optional(),
  room: z.string().optional(),
  zone: z.string().optional(),
  timestamp: z.string().min(1, "Timestamp is required"),
  deviceId: z.string().optional(),
  batteryLevel: z.number().min(0).max(100).optional(),
  signalStrength: z.number().optional(),
  isGeofenceViolation: z.boolean().default(false),
  geofenceName: z.string().optional(),
  notes: z.string().optional()
});

export const updateTelemetrySchema = insertTelemetrySchema.partial();

export type InsertTelemetry = z.infer<typeof insertTelemetrySchema>;
export type UpdateTelemetry = z.infer<typeof updateTelemetrySchema>;

// Batch/Lot Tracking schema
export const insertBatchSchema = z.object({
  batchNumber: z.string().min(1, "Batch number is required"),
  inventoryId: z.number().min(1, "Inventory ID is required"),
  lotNumber: z.string().optional(),
  quantity: z.number().min(0, "Quantity cannot be negative"),
  unitOfMeasure: z.string().default("piece"),
  manufacturingDate: z.string().optional(),
  expiryDate: z.string().optional(),
  receivedDate: z.string().min(1, "Received date is required"),
  supplierId: z.number().optional(),
  supplierBatchRef: z.string().optional(),
  qualityStatus: z.enum(["pending", "approved", "rejected", "quarantined"]).default("pending"),
  qualityInspectionDate: z.string().optional(),
  qualityInspector: z.string().optional(),
  qualityNotes: z.string().optional(),
  storageLocation: z.string().optional(),
  storageConditions: z.string().optional(),
  currentQuantity: z.number().min(0).optional(),
  reservedQuantity: z.number().min(0).default(0),
  unitCost: z.number().min(0).optional(),
  totalCost: z.number().min(0).optional(),
  status: z.enum(["active", "depleted", "expired", "recalled", "disposed"]).default("active"),
  recallStatus: z.boolean().default(false),
  recallReason: z.string().optional(),
  recallDate: z.string().optional(),
  certifications: z.array(z.string()).optional(),
  testResults: z.record(z.any()).optional(),
  kewpsForm: z.string().optional(),
  notes: z.string().optional()
});

export const updateBatchSchema = insertBatchSchema.partial();

export type InsertBatch = z.infer<typeof insertBatchSchema>;
export type UpdateBatch = z.infer<typeof updateBatchSchema>;

// Sustainability Metrics schema
export const insertSustainabilitySchema = z.object({
  recordType: z.enum(["carbon_footprint", "energy_consumption", "waste_generation", "water_usage", "recycling", "emissions"]),
  assetId: z.number().optional(),
  inventoryId: z.number().optional(),
  department: z.string().optional(),
  periodStart: z.string().min(1, "Period start is required"),
  periodEnd: z.string().min(1, "Period end is required"),
  metricValue: z.number().min(0, "Metric value cannot be negative"),
  unit: z.string().min(1, "Unit is required"),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  calculationMethod: z.string().optional(),
  emissionFactor: z.number().optional(),
  scope: z.enum(["scope1", "scope2", "scope3"]).optional(),
  wasteType: z.enum(["general", "recyclable", "hazardous", "e-waste", "organic", "other"]).optional(),
  disposalMethod: z.enum(["landfill", "recycling", "composting", "incineration", "reuse", "other"]).optional(),
  recyclingRate: z.number().min(0).max(100).optional(),
  costSavings: z.number().optional(),
  environmentalImpact: z.string().optional(),
  certifications: z.array(z.string()).optional(),
  complianceStatus: z.enum(["compliant", "non_compliant", "pending_review"]).default("pending_review"),
  targetValue: z.number().optional(),
  targetDate: z.string().optional(),
  improvementActions: z.string().optional(),
  verifiedBy: z.string().optional(),
  verificationDate: z.string().optional(),
  notes: z.string().optional(),
  attachments: z.array(z.string()).optional()
});

export const updateSustainabilitySchema = insertSustainabilitySchema.partial();

export type InsertSustainability = z.infer<typeof insertSustainabilitySchema>;
export type UpdateSustainability = z.infer<typeof updateSustainabilitySchema>;

// AI Prediction/Forecast schema
export const insertPredictionSchema = z.object({
  predictionType: z.enum(["demand_forecast", "maintenance_prediction", "stock_optimization", "cost_forecast", "lifecycle_estimate"]),
  targetId: z.number().optional(),
  targetType: z.enum(["asset", "inventory", "supplier", "department"]).optional(),
  modelName: z.string().min(1, "Model name is required"),
  modelVersion: z.string().optional(),
  predictionDate: z.string().min(1, "Prediction date is required"),
  forecastPeriod: z.string().optional(),
  forecastHorizon: z.number().optional(),
  predictedValue: z.number().optional(),
  predictedCategory: z.string().optional(),
  confidence: z.number().min(0).max(100).optional(),
  lowerBound: z.number().optional(),
  upperBound: z.number().optional(),
  actualValue: z.number().optional(),
  accuracy: z.number().min(0).max(100).optional(),
  features: z.record(z.any()).optional(),
  recommendations: z.string().optional(),
  priority: z.enum(["low", "medium", "high", "critical"]).default("medium"),
  status: z.enum(["pending", "active", "completed", "archived"]).default("active"),
  actionTaken: z.string().optional(),
  notes: z.string().optional()
});

export const updatePredictionSchema = insertPredictionSchema.partial();

export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type UpdatePrediction = z.infer<typeof updatePredictionSchema>;

// Automated Workflow schema
export const insertWorkflowSchema = z.object({
  workflowName: z.string().min(1, "Workflow name is required"),
  workflowType: z.enum(["alert", "approval", "reorder", "maintenance", "inspection", "disposal", "backup", "report"]),
  triggerType: z.enum(["schedule", "threshold", "event", "manual"]),
  triggerConditions: z.record(z.any()),
  schedule: z.string().optional(),
  targetType: z.enum(["asset", "inventory", "supplier", "user", "system"]).optional(),
  actions: z.array(z.object({
    actionType: z.string(),
    parameters: z.record(z.any()).optional(),
    order: z.number()
  })),
  notificationChannels: z.array(z.enum(["email", "sms", "system", "mobile"])).optional(),
  recipients: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  priority: z.enum(["low", "medium", "high", "critical"]).default("medium"),
  lastExecuted: z.string().optional(),
  nextExecution: z.string().optional(),
  executionCount: z.number().default(0),
  successCount: z.number().default(0),
  failureCount: z.number().default(0),
  notes: z.string().optional()
});

export const updateWorkflowSchema = insertWorkflowSchema.partial();

export type InsertWorkflow = z.infer<typeof insertWorkflowSchema>;
export type UpdateWorkflow = z.infer<typeof updateWorkflowSchema>;

// Customer/Supplier Portal Access schema
export const insertPortalAccessSchema = z.object({
  userId: z.number().optional(),
  supplierId: z.number().optional(),
  accessType: z.enum(["supplier", "customer", "partner", "vendor"]),
  email: z.string().email("Invalid email format"),
  fullName: z.string().min(1, "Full name is required"),
  company: z.string().optional(),
  phone: z.string().optional(),
  permissions: z.array(z.enum([
    "view_orders",
    "place_orders",
    "view_inventory",
    "view_invoices",
    "submit_quotes",
    "track_shipments",
    "view_reports",
    "provide_feedback"
  ])),
  accessLevel: z.enum(["read_only", "standard", "advanced"]).default("read_only"),
  isActive: z.boolean().default(true),
  activationDate: z.string().optional(),
  expiryDate: z.string().optional(),
  lastLogin: z.string().optional(),
  loginCount: z.number().default(0),
  apiKey: z.string().optional(),
  ipWhitelist: z.array(z.string()).optional(),
  twoFactorEnabled: z.boolean().default(false),
  notes: z.string().optional()
});

export const updatePortalAccessSchema = insertPortalAccessSchema.partial();

export type InsertPortalAccess = z.infer<typeof insertPortalAccessSchema>;
export type UpdatePortalAccess = z.infer<typeof updatePortalAccessSchema>;

// Feedback/Rating schema
export const insertFeedbackSchema = z.object({
  feedbackType: z.enum(["supplier_rating", "asset_performance", "service_quality", "product_feedback", "system_feedback"]),
  relatedId: z.number().optional(),
  relatedType: z.enum(["asset", "inventory", "supplier", "service", "system"]).optional(),
  rating: z.number().min(1).max(5),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  submittedBy: z.string().min(1, "Submitted by is required"),
  submittedDate: z.string().min(1, "Submitted date is required"),
  category: z.string().optional(),
  priority: z.enum(["low", "medium", "high"]).default("medium"),
  status: z.enum(["new", "reviewed", "in_progress", "resolved", "closed"]).default("new"),
  assignedTo: z.string().optional(),
  response: z.string().optional(),
  responseDate: z.string().optional(),
  actionTaken: z.string().optional(),
  tags: z.array(z.string()).optional(),
  attachments: z.array(z.string()).optional()
});

export const updateFeedbackSchema = insertFeedbackSchema.partial();

export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type UpdateFeedback = z.infer<typeof updateFeedbackSchema>;

// Enhanced Audit Log schema (signed, append-only)
export const insertAuditLogSchema = z.object({
  timestamp: z.string().min(1, "Timestamp is required"),
  userId: z.number().optional(),
  username: z.string().min(1, "Username is required"),
  action: z.enum([
    "create", "read", "update", "delete", 
    "login", "logout", "export", "import",
    "approve", "reject", "transfer", "dispose",
    "backup", "restore", "configure"
  ]),
  resourceType: z.enum(["asset", "inventory", "supplier", "user", "system", "report", "workflow", "sensor", "batch"]),
  resourceId: z.string().optional(),
  changes: z.record(z.any()).optional(),
  ipAddress: z.string().optional(),
  userAgent: z.string().optional(),
  location: z.string().optional(),
  status: z.enum(["success", "failure", "warning"]).default("success"),
  errorMessage: z.string().optional(),
  duration: z.number().optional(),
  previousHash: z.string().optional(),
  currentHash: z.string().optional(),
  signature: z.string().optional(),
  verifiedAt: z.string().optional(),
  metadata: z.record(z.any()).optional()
});

export const updateAuditLogSchema = insertAuditLogSchema.partial();

export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type UpdateAuditLog = z.infer<typeof updateAuditLogSchema>;

// Disaster Recovery/Backup schema
export const insertBackupSchema = z.object({
  backupType: z.enum(["full", "incremental", "differential", "snapshot"]),
  backupDate: z.string().min(1, "Backup date is required"),
  backupSize: z.number().min(0),
  sizeUnit: z.enum(["KB", "MB", "GB", "TB"]).default("MB"),
  location: z.string().min(1, "Location is required"),
  storageType: z.enum(["local", "cloud", "offsite", "hybrid"]),
  encryptionEnabled: z.boolean().default(true),
  encryptionType: z.string().optional(),
  compressionEnabled: z.boolean().default(true),
  compressionRatio: z.number().optional(),
  status: z.enum(["in_progress", "completed", "failed", "verified"]),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  duration: z.number().optional(),
  recordCount: z.number().optional(),
  tablesBackedUp: z.array(z.string()).optional(),
  verificationDate: z.string().optional(),
  verificationStatus: z.enum(["passed", "failed", "pending"]).optional(),
  retentionDate: z.string().optional(),
  autoDelete: z.boolean().default(false),
  restorable: z.boolean().default(true),
  checksum: z.string().optional(),
  notes: z.string().optional()
});

export const updateBackupSchema = insertBackupSchema.partial();

export type InsertBackup = z.infer<typeof insertBackupSchema>;
export type UpdateBackup = z.infer<typeof updateBackupSchema>;

// =========== PHASE 2: PROCUREMENT & PURCHASE MANAGEMENT ===========

// Purchase Order schema
export const insertPurchaseOrderSchema = z.object({
  poNumber: z.string().min(1, "PO number is required"),
  supplierId: z.number().min(1, "Supplier ID is required"),
  orderDate: z.string().min(1, "Order date is required"),
  expectedDeliveryDate: z.string().optional(),
  actualDeliveryDate: z.string().optional(),
  status: z.enum(["draft", "pending_approval", "approved", "sent", "partially_received", "received", "closed", "cancelled"]).default("draft"),
  totalAmount: z.number().min(0),
  taxAmount: z.number().min(0).default(0),
  shippingCost: z.number().min(0).default(0),
  discount: z.number().min(0).default(0),
  grandTotal: z.number().min(0),
  currency: z.string().default("MYR"),
  paymentTerms: z.string().optional(),
  paymentStatus: z.enum(["unpaid", "partial", "paid"]).default("unpaid"),
  deliveryAddress: z.string().optional(),
  billingAddress: z.string().optional(),
  requestedBy: z.string().min(1, "Requested by is required"),
  approvedBy: z.string().optional(),
  approvalDate: z.string().optional(),
  department: z.string().optional(),
  project: z.string().optional(),
  budgetCode: z.string().optional(),
  notes: z.string().optional(),
  attachments: z.array(z.string()).optional(),
  kewpaReference: z.string().optional()
});

export const updatePurchaseOrderSchema = insertPurchaseOrderSchema.partial();

export type InsertPurchaseOrder = z.infer<typeof insertPurchaseOrderSchema>;
export type UpdatePurchaseOrder = z.infer<typeof updatePurchaseOrderSchema>;

// Purchase Order Item schema
export const insertPurchaseOrderItemSchema = z.object({
  purchaseOrderId: z.number().min(1, "Purchase order ID is required"),
  itemType: z.enum(["asset", "inventory", "service", "other"]),
  itemId: z.number().optional(),
  itemName: z.string().min(1, "Item name is required"),
  description: z.string().optional(),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  unitPrice: z.number().min(0),
  taxRate: z.number().min(0).default(0),
  taxAmount: z.number().min(0).default(0),
  totalPrice: z.number().min(0),
  receivedQuantity: z.number().min(0).default(0),
  unitOfMeasure: z.string().default("piece"),
  specifications: z.string().optional(),
  notes: z.string().optional()
});

export const updatePurchaseOrderItemSchema = insertPurchaseOrderItemSchema.partial();

export type InsertPurchaseOrderItem = z.infer<typeof insertPurchaseOrderItemSchema>;
export type UpdatePurchaseOrderItem = z.infer<typeof updatePurchaseOrderItemSchema>;

// Procurement Request schema
export const insertProcurementRequestSchema = z.object({
  requestNumber: z.string().min(1, "Request number is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  requestType: z.enum(["asset", "inventory", "service", "maintenance", "other"]),
  priority: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  requestedBy: z.string().min(1, "Requested by is required"),
  department: z.string().optional(),
  requestDate: z.string().min(1, "Request date is required"),
  requiredDate: z.string().optional(),
  estimatedCost: z.number().min(0).optional(),
  budgetCode: z.string().optional(),
  justification: z.string().optional(),
  status: z.enum(["draft", "submitted", "under_review", "approved", "rejected", "on_hold", "converted_to_po", "cancelled"]).default("draft"),
  reviewedBy: z.string().optional(),
  reviewDate: z.string().optional(),
  approvedBy: z.string().optional(),
  approvalDate: z.string().optional(),
  rejectionReason: z.string().optional(),
  purchaseOrderId: z.number().optional(),
  items: z.array(z.object({
    itemName: z.string(),
    quantity: z.number(),
    estimatedPrice: z.number().optional(),
    specifications: z.string().optional()
  })).optional(),
  attachments: z.array(z.string()).optional(),
  notes: z.string().optional()
});

export const updateProcurementRequestSchema = insertProcurementRequestSchema.partial();

export type InsertProcurementRequest = z.infer<typeof insertProcurementRequestSchema>;
export type UpdateProcurementRequest = z.infer<typeof updateProcurementRequestSchema>;

// Vendor Contract schema
export const insertVendorContractSchema = z.object({
  contractNumber: z.string().min(1, "Contract number is required"),
  supplierId: z.number().min(1, "Supplier ID is required"),
  contractType: z.enum(["supply", "service", "maintenance", "lease", "license", "other"]),
  title: z.string().min(1, "Contract title is required"),
  description: z.string().optional(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  value: z.number().min(0),
  currency: z.string().default("MYR"),
  paymentSchedule: z.string().optional(),
  renewalTerms: z.string().optional(),
  autoRenewal: z.boolean().default(false),
  status: z.enum(["draft", "active", "expiring_soon", "expired", "renewed", "terminated"]).default("draft"),
  terms: z.string().optional(),
  sla: z.string().optional(),
  performanceMetrics: z.record(z.any()).optional(),
  penaltyClause: z.string().optional(),
  signedBy: z.string().optional(),
  signedDate: z.string().optional(),
  reviewDate: z.string().optional(),
  attachments: z.array(z.string()).optional(),
  notes: z.string().optional()
});

export const updateVendorContractSchema = insertVendorContractSchema.partial();

export type InsertVendorContract = z.infer<typeof insertVendorContractSchema>;
export type UpdateVendorContract = z.infer<typeof updateVendorContractSchema>;

// =========== PHASE 3: WORK ORDER MANAGEMENT ===========

// Work Order schema
export const insertWorkOrderSchema = z.object({
  workOrderNumber: z.string().min(1, "Work order number is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  workType: z.enum(["installation", "repair", "maintenance", "inspection", "upgrade", "relocation", "disposal", "other"]),
  priority: z.enum(["low", "medium", "high", "critical"]).default("medium"),
  assetId: z.number().optional(),
  inventoryId: z.number().optional(),
  location: z.string().optional(),
  department: z.string().optional(),
  requestedBy: z.string().min(1, "Requested by is required"),
  assignedTo: z.string().optional(),
  assignedTeam: z.string().optional(),
  status: z.enum(["draft", "pending", "assigned", "in_progress", "on_hold", "completed", "cancelled", "reviewed"]).default("draft"),
  scheduledStartDate: z.string().optional(),
  scheduledEndDate: z.string().optional(),
  actualStartDate: z.string().optional(),
  actualEndDate: z.string().optional(),
  estimatedHours: z.number().optional(),
  actualHours: z.number().optional(),
  estimatedCost: z.number().optional(),
  actualCost: z.number().optional(),
  materials: z.array(z.object({
    itemName: z.string(),
    quantity: z.number(),
    cost: z.number().optional()
  })).optional(),
  workPerformed: z.string().optional(),
  completionNotes: z.string().optional(),
  followUpRequired: z.boolean().default(false),
  followUpDetails: z.string().optional(),
  customerSignature: z.string().optional(),
  technicianSignature: z.string().optional(),
  attachments: z.array(z.string()).optional(),
  kewpaReference: z.string().optional()
});

export const updateWorkOrderSchema = insertWorkOrderSchema.partial();

export type InsertWorkOrder = z.infer<typeof insertWorkOrderSchema>;
export type UpdateWorkOrder = z.infer<typeof updateWorkOrderSchema>;

// =========== PHASE 4: DOCUMENT MANAGEMENT ===========

// Document schema
export const insertDocumentSchema = z.object({
  documentName: z.string().min(1, "Document name is required"),
  documentType: z.enum(["manual", "warranty", "certificate", "invoice", "contract", "report", "policy", "procedure", "specification", "drawing", "photo", "other"]),
  category: z.string().optional(),
  description: z.string().optional(),
  fileUrl: z.string().min(1, "File URL is required"),
  fileName: z.string().min(1, "File name is required"),
  fileSize: z.number().min(0),
  mimeType: z.string().min(1, "MIME type is required"),
  version: z.string().default("1.0"),
  relatedType: z.enum(["asset", "inventory", "supplier", "user", "purchase_order", "work_order", "maintenance", "inspection", "contract", "general"]).optional(),
  relatedId: z.number().optional(),
  uploadedBy: z.string().min(1, "Uploaded by is required"),
  uploadDate: z.string().min(1, "Upload date is required"),
  expiryDate: z.string().optional(),
  isConfidential: z.boolean().default(false),
  accessLevel: z.enum(["public", "internal", "restricted", "confidential"]).default("internal"),
  tags: z.array(z.string()).optional(),
  checksum: z.string().optional(),
  status: z.enum(["active", "archived", "deleted"]).default("active"),
  notes: z.string().optional()
});

export const updateDocumentSchema = insertDocumentSchema.partial();

export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type UpdateDocument = z.infer<typeof updateDocumentSchema>;

// =========== PHASE 5: NOTIFICATIONS & ALERTS ===========

// Notification schema
export const insertNotificationSchema = z.object({
  notificationType: z.enum(["alert", "reminder", "approval_request", "status_update", "system", "warning", "error", "info"]),
  priority: z.enum(["low", "medium", "high", "critical"]).default("medium"),
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  recipientId: z.number().optional(),
  recipientEmail: z.string().optional(),
  recipientRole: z.string().optional(),
  relatedType: z.enum(["asset", "inventory", "purchase_order", "work_order", "maintenance", "inspection", "workflow", "system"]).optional(),
  relatedId: z.number().optional(),
  channel: z.enum(["system", "email", "sms", "mobile_push"]),
  status: z.enum(["pending", "sent", "delivered", "read", "failed"]).default("pending"),
  scheduledTime: z.string().optional(),
  sentTime: z.string().optional(),
  readTime: z.string().optional(),
  expiryTime: z.string().optional(),
  actionRequired: z.boolean().default(false),
  actionUrl: z.string().optional(),
  actionLabel: z.string().optional(),
  metadata: z.record(z.any()).optional()
});

export const updateNotificationSchema = insertNotificationSchema.partial();

export type InsertNotification = z.infer<typeof insertNotificationSchema>;
export type UpdateNotification = z.infer<typeof updateNotificationSchema>;

// =========== PHASE 6: INTEGRATION & SYNC ===========

// Integration Log schema
export const insertIntegrationLogSchema = z.object({
  integrationName: z.string().min(1, "Integration name is required"),
  integrationType: z.enum(["erp", "accounting", "ecommerce", "shipping", "payment", "crm", "iot", "api", "other"]),
  action: z.enum(["sync", "import", "export", "update", "delete", "webhook"]),
  direction: z.enum(["inbound", "outbound", "bidirectional"]),
  status: z.enum(["initiated", "in_progress", "success", "partial_success", "failed"]),
  recordsProcessed: z.number().min(0).default(0),
  recordsSucceeded: z.number().min(0).default(0),
  recordsFailed: z.number().min(0).default(0),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().optional(),
  duration: z.number().optional(),
  requestPayload: z.string().optional(),
  responsePayload: z.string().optional(),
  errorMessage: z.string().optional(),
  errorDetails: z.string().optional(),
  affectedRecords: z.array(z.object({
    recordType: z.string(),
    recordId: z.string(),
    status: z.string()
  })).optional(),
  metadata: z.record(z.any()).optional()
});

export const updateIntegrationLogSchema = insertIntegrationLogSchema.partial();

export type InsertIntegrationLog = z.infer<typeof insertIntegrationLogSchema>;
export type UpdateIntegrationLog = z.infer<typeof updateIntegrationLogSchema>;

// =========== PHASE 7: ADVANCED REPORTING ===========

// Report Template schema
export const insertReportTemplateSchema = z.object({
  templateName: z.string().min(1, "Template name is required"),
  templateCode: z.string().min(1, "Template code is required"),
  category: z.enum(["asset", "inventory", "financial", "compliance", "maintenance", "procurement", "custom"]),
  description: z.string().optional(),
  reportType: z.enum(["tabular", "summary", "chart", "dashboard", "export"]),
  dataSource: z.string().min(1, "Data source is required"),
  filters: z.record(z.any()).optional(),
  columns: z.array(z.object({
    field: z.string(),
    label: z.string(),
    type: z.string(),
    format: z.string().optional()
  })).optional(),
  groupBy: z.array(z.string()).optional(),
  sortBy: z.array(z.object({
    field: z.string(),
    direction: z.enum(["asc", "desc"])
  })).optional(),
  chartConfig: z.record(z.any()).optional(),
  schedule: z.object({
    enabled: z.boolean(),
    frequency: z.enum(["daily", "weekly", "monthly", "quarterly", "yearly"]).optional(),
    time: z.string().optional(),
    recipients: z.array(z.string()).optional()
  }).optional(),
  outputFormat: z.array(z.enum(["pdf", "excel", "csv", "html"])).optional(),
  isPublic: z.boolean().default(false),
  createdBy: z.string().optional(),
  lastModifiedBy: z.string().optional(),
  tags: z.array(z.string()).optional()
});

export const updateReportTemplateSchema = insertReportTemplateSchema.partial();

export type InsertReportTemplate = z.infer<typeof insertReportTemplateSchema>;
export type UpdateReportTemplate = z.infer<typeof updateReportTemplateSchema>;

// =========== PHASE 8: E-COMMERCE INTEGRATION ===========

// E-commerce Channel schema
export const insertEcommerceChannelSchema = z.object({
  channelName: z.string().min(1, "Channel name is required"),
  channelType: z.enum(["shopify", "woocommerce", "magento", "amazon", "ebay", "lazada", "shopee", "custom"]),
  status: z.enum(["active", "inactive", "error", "syncing"]).default("inactive"),
  apiUrl: z.string().optional(),
  apiKey: z.string().optional(),
  storeId: z.string().optional(),
  lastSyncTime: z.string().optional(),
  syncFrequency: z.number().default(60),
  autoSync: z.boolean().default(false),
  syncInventory: z.boolean().default(true),
  syncOrders: z.boolean().default(true),
  syncProducts: z.boolean().default(true),
  inventoryMapping: z.record(z.any()).optional(),
  configuration: z.record(z.any()).optional(),
  errorLog: z.string().optional()
});

export const updateEcommerceChannelSchema = insertEcommerceChannelSchema.partial();

export type InsertEcommerceChannel = z.infer<typeof insertEcommerceChannelSchema>;
export type UpdateEcommerceChannel = z.infer<typeof updateEcommerceChannelSchema>;

// =========== PHASE 9: COLLABORATION ===========

// Team Comment schema
export const insertCommentSchema = z.object({
  relatedType: z.enum(["asset", "inventory", "purchase_order", "work_order", "maintenance", "inspection", "task", "document"]),
  relatedId: z.number().min(1, "Related ID is required"),
  commentText: z.string().min(1, "Comment text is required"),
  commentedBy: z.string().min(1, "Commented by is required"),
  commentDate: z.string().min(1, "Comment date is required"),
  parentCommentId: z.number().optional(),
  mentions: z.array(z.string()).optional(),
  attachments: z.array(z.string()).optional(),
  isPrivate: z.boolean().default(false),
  status: z.enum(["active", "edited", "deleted"]).default("active")
});

export const updateCommentSchema = insertCommentSchema.partial();

export type InsertComment = z.infer<typeof insertCommentSchema>;
export type UpdateComment = z.infer<typeof updateCommentSchema>;

// Task Assignment schema
export const insertTaskSchema = z.object({
  taskTitle: z.string().min(1, "Task title is required"),
  description: z.string().optional(),
  taskType: z.enum(["general", "inspection", "maintenance", "procurement", "review", "approval", "other"]),
  priority: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  status: z.enum(["pending", "in_progress", "completed", "cancelled", "overdue"]).default("pending"),
  assignedTo: z.string().optional(),
  assignedBy: z.string().min(1, "Assigned by is required"),
  relatedType: z.enum(["asset", "inventory", "purchase_order", "work_order", "maintenance", "inspection"]).optional(),
  relatedId: z.number().optional(),
  dueDate: z.string().optional(),
  completedDate: z.string().optional(),
  estimatedHours: z.number().optional(),
  actualHours: z.number().optional(),
  notes: z.string().optional(),
  attachments: z.array(z.string()).optional()
});

export const updateTaskSchema = insertTaskSchema.partial();

export type InsertTask = z.infer<typeof insertTaskSchema>;
export type UpdateTask = z.infer<typeof insertTaskSchema>;

// =========== PHASE 10: GEOFENCING ===========

// Geofence schema
export const insertGeofenceSchema = z.object({
  geofenceName: z.string().min(1, "Geofence name is required"),
  description: z.string().optional(),
  geofenceType: z.enum(["circular", "polygon", "building", "zone", "facility"]),
  centerLatitude: z.number().min(-90).max(90).optional(),
  centerLongitude: z.number().min(-180).max(180).optional(),
  radius: z.number().min(0).optional(),
  polygonCoordinates: z.array(z.object({
    latitude: z.number(),
    longitude: z.number()
  })).optional(),
  building: z.string().optional(),
  floor: z.string().optional(),
  zone: z.string().optional(),
  isActive: z.boolean().default(true),
  alertOnEntry: z.boolean().default(true),
  alertOnExit: z.boolean().default(true),
  alertRecipients: z.array(z.string()).optional(),
  allowedAssets: z.array(z.number()).optional(),
  metadata: z.record(z.any()).optional()
});

export const updateGeofenceSchema = insertGeofenceSchema.partial();

export type InsertGeofence = z.infer<typeof insertGeofenceSchema>;
export type UpdateGeofence = z.infer<typeof updateGeofenceSchema>;

// =========== PHASE 11: TRAINING & COMPLIANCE ===========

// Training Record schema
export const insertTrainingRecordSchema = z.object({
  employeeId: z.number().optional(),
  employeeName: z.string().min(1, "Employee name is required"),
  department: z.string().optional(),
  trainingType: z.enum(["orientation", "safety", "equipment", "software", "compliance", "skill_development", "certification", "other"]),
  trainingTitle: z.string().min(1, "Training title is required"),
  description: z.string().optional(),
  provider: z.string().optional(),
  trainingDate: z.string().min(1, "Training date is required"),
  completionDate: z.string().optional(),
  expiryDate: z.string().optional(),
  duration: z.number().optional(),
  status: z.enum(["scheduled", "in_progress", "completed", "cancelled", "expired"]).default("scheduled"),
  score: z.number().min(0).max(100).optional(),
  passed: z.boolean().optional(),
  certificateUrl: z.string().optional(),
  certificateNumber: z.string().optional(),
  cost: z.number().min(0).optional(),
  notes: z.string().optional(),
  attachments: z.array(z.string()).optional()
});

export const updateTrainingRecordSchema = insertTrainingRecordSchema.partial();

export type InsertTrainingRecord = z.infer<typeof insertTrainingRecordSchema>;
export type UpdateTrainingRecord = z.infer<typeof updateTrainingRecordSchema>;

// =========== PHASE 12: CUSTOM FIELDS & API ACCESS ===========

// Custom Field Definition schema
export const insertCustomFieldSchema = z.object({
  fieldName: z.string().min(1, "Field name is required"),
  fieldLabel: z.string().min(1, "Field label is required"),
  entityType: z.enum(["asset", "inventory", "supplier", "user", "purchase_order", "work_order"]),
  fieldType: z.enum(["text", "number", "date", "boolean", "select", "multiselect", "textarea", "url", "email", "phone"]),
  isRequired: z.boolean().default(false),
  defaultValue: z.string().optional(),
  options: z.array(z.string()).optional(),
  validationRules: z.record(z.any()).optional(),
  displayOrder: z.number().default(0),
  isActive: z.boolean().default(true),
  createdBy: z.string().optional()
});

export const updateCustomFieldSchema = insertCustomFieldSchema.partial();

export type InsertCustomField = z.infer<typeof insertCustomFieldSchema>;
export type UpdateCustomField = z.infer<typeof insertCustomFieldSchema>;

// API Access Key schema
export const insertApiKeySchema = z.object({
  keyName: z.string().min(1, "Key name is required"),
  apiKey: z.string().min(1, "API key is required"),
  apiSecret: z.string().optional(),
  description: z.string().optional(),
  userId: z.number().optional(),
  applicationName: z.string().optional(),
  permissions: z.array(z.enum([
    "read_assets", "write_assets",
    "read_inventory", "write_inventory",
    "read_suppliers", "write_suppliers",
    "read_orders", "write_orders",
    "read_reports", "write_reports",
    "admin"
  ])),
  ipWhitelist: z.array(z.string()).optional(),
  rateLimit: z.number().default(1000),
  isActive: z.boolean().default(true),
  expiryDate: z.string().optional(),
  lastUsed: z.string().optional(),
  usageCount: z.number().default(0),
  createdBy: z.string().optional()
});

export const updateApiKeySchema = insertApiKeySchema.partial();

export type InsertApiKey = z.infer<typeof insertApiKeySchema>;
export type UpdateApiKey = z.infer<typeof updateApiKeySchema>;

// Export all schemas
export const schemas = {
  insertUserSchema,
  updateUserSchema,
  insertAssetSchema,
  updateAssetSchema,
  insertInventoryItemSchema,
  updateInventoryItemSchema,
  insertSupplierSchema,
  updateSupplierSchema,
  insertMovementSchema,
  updateMovementSchema,
  insertInspectionSchema,
  updateInspectionSchema,
  insertMaintenanceSchema,
  updateMaintenanceSchema,
  insertWidgetSchema,
  updateWidgetSchema,
  // Phase 1 Advanced Features
  insertIoTSensorSchema,
  updateIoTSensorSchema,
  insertSensorReadingSchema,
  updateSensorReadingSchema,
  insertTelemetrySchema,
  updateTelemetrySchema,
  insertBatchSchema,
  updateBatchSchema,
  insertSustainabilitySchema,
  updateSustainabilitySchema,
  insertPredictionSchema,
  updatePredictionSchema,
  insertWorkflowSchema,
  updateWorkflowSchema,
  insertPortalAccessSchema,
  updatePortalAccessSchema,
  insertFeedbackSchema,
  updateFeedbackSchema,
  insertAuditLogSchema,
  updateAuditLogSchema,
  insertBackupSchema,
  updateBackupSchema,
  // Phase 2: Procurement & Purchase Management
  insertPurchaseOrderSchema,
  updatePurchaseOrderSchema,
  insertPurchaseOrderItemSchema,
  updatePurchaseOrderItemSchema,
  insertProcurementRequestSchema,
  updateProcurementRequestSchema,
  insertVendorContractSchema,
  updateVendorContractSchema,
  // Phase 3: Work Order Management
  insertWorkOrderSchema,
  updateWorkOrderSchema,
  // Phase 4: Document Management
  insertDocumentSchema,
  updateDocumentSchema,
  // Phase 5: Notifications & Alerts
  insertNotificationSchema,
  updateNotificationSchema,
  // Phase 6: Integration & Sync
  insertIntegrationLogSchema,
  updateIntegrationLogSchema,
  // Phase 7: Advanced Reporting
  insertReportTemplateSchema,
  updateReportTemplateSchema,
  // Phase 8: E-commerce Integration
  insertEcommerceChannelSchema,
  updateEcommerceChannelSchema,
  // Phase 9: Collaboration
  insertCommentSchema,
  updateCommentSchema,
  insertTaskSchema,
  updateTaskSchema,
  // Phase 10: Geofencing
  insertGeofenceSchema,
  updateGeofenceSchema,
  // Phase 11: Training & Compliance
  insertTrainingRecordSchema,
  updateTrainingRecordSchema,
  // Phase 12: Custom Fields & API Access
  insertCustomFieldSchema,
  updateCustomFieldSchema,
  insertApiKeySchema,
  updateApiKeySchema
};

// =========== DRIZZLE ORM TABLE DEFINITIONS ===========

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("staff"),
  fullName: text("full_name").notNull(),
  department: text("department"),
  permissions: text("permissions"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type User = typeof users.$inferSelect;

// Assets table
export const assets = pgTable("assets", {
  id: serial("id").primaryKey(),
  assetTag: text("asset_tag").notNull().unique(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  subcategory: text("subcategory"),
  brand: text("brand"),
  model: text("model"),
  serialNumber: text("serial_number"),
  specifications: text("specifications"),
  purchaseDate: timestamp("purchase_date"),
  purchasePrice: real("purchase_price"),
  currentValue: real("current_value"),
  depreciationRate: real("depreciation_rate"),
  condition: text("condition").notNull().default("Good"),
  status: text("status").notNull().default("Active"),
  location: text("location"),
  building: text("building"),
  floor: text("floor"),
  room: text("room"),
  department: text("department"),
  responsibleOfficer: text("responsible_officer"),
  custodian: text("custodian"),
  supplierId: integer("supplier_id"),
  warrantyStart: timestamp("warranty_start"),
  warrantyEnd: timestamp("warranty_end"),
  lastInspectionDate: timestamp("last_inspection_date"),
  nextInspectionDate: timestamp("next_inspection_date"),
  maintenanceSchedule: text("maintenance_schedule"),
  insurancePolicy: text("insurance_policy"),
  insuranceValue: real("insurance_value"),
  fundingSource: text("funding_source"),
  acquisitionMethod: text("acquisition_method"),
  disposalDate: timestamp("disposal_date"),
  disposalMethod: text("disposal_method"),
  disposalValue: real("disposal_value"),
  notes: text("notes"),
  qrCode: text("qr_code"),
  barcode: text("barcode"),
  imageUrl: text("image_url"),
  kewpaForm: text("kewpa_form"),
  kewpaReference: text("kewpa_reference"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Asset = typeof assets.$inferSelect;

// Inventory Items table
export const inventoryItems = pgTable("inventory_items", {
  id: serial("id").primaryKey(),
  sku: text("sku").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  subcategory: text("subcategory"),
  unitOfMeasure: text("unit_of_measure").notNull().default("piece"),
  quantity: integer("quantity").notNull().default(0),
  reservedQuantity: integer("reserved_quantity").notNull().default(0),
  price: real("price").notNull(),
  totalValue: real("total_value"),
  reorderLevel: integer("reorder_level").notNull().default(10),
  maximumStock: integer("maximum_stock"),
  location: text("location"),
  binLocation: text("bin_location"),
  supplierId: integer("supplier_id"),
  supplierPartNumber: text("supplier_part_number"),
  expiryDate: timestamp("expiry_date"),
  batchNumber: text("batch_number"),
  manufacturingDate: timestamp("manufacturing_date"),
  lastCountDate: timestamp("last_count_date"),
  nextCountDate: timestamp("next_count_date"),
  abcClassification: text("abc_classification"),
  status: text("status").notNull().default("Active"),
  notes: text("notes"),
  qrCode: text("qr_code"),
  barcode: text("barcode"),
  imageUrl: text("image_url"),
  kewpsForm: text("kewps_form"),
  kewpsReference: text("kewps_reference"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type InventoryItem = typeof inventoryItems.$inferSelect;

// Suppliers table
export const suppliers = pgTable("suppliers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code"),
  contactPerson: text("contact_person"),
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  postalCode: text("postal_code"),
  country: text("country").notNull().default("Malaysia"),
  taxId: text("tax_id"),
  registrationNumber: text("registration_number"),
  paymentTerms: text("payment_terms"),
  creditLimit: real("credit_limit"),
  category: text("category"),
  status: text("status").notNull().default("Active"),
  rating: integer("rating"),
  notes: text("notes"),
  isPreferred: boolean("is_preferred").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Supplier = typeof suppliers.$inferSelect;

// Asset Movements table
export const assetMovements = pgTable("asset_movements", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  type: text("type").notNull(),
  fromLocation: text("from_location"),
  toLocation: text("to_location"),
  fromDepartment: text("from_department"),
  toDepartment: text("to_department"),
  fromResponsible: text("from_responsible"),
  toResponsible: text("to_responsible"),
  requestedBy: text("requested_by").notNull(),
  approvedBy: text("approved_by"),
  requestDate: timestamp("request_date").notNull().defaultNow(),
  approvalDate: timestamp("approval_date"),
  completedDate: timestamp("completed_date"),
  expectedReturnDate: timestamp("expected_return_date"),
  actualReturnDate: timestamp("actual_return_date"),
  returnDate: timestamp("return_date"),
  purpose: text("purpose"),
  condition: text("condition"),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  kewpaForm: text("kewpa_form"),
  referenceNumber: text("reference_number"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetMovement = typeof assetMovements.$inferSelect;

// Asset Inspections table
export const assetInspections = pgTable("asset_inspections", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  inspectionDate: timestamp("inspection_date").notNull(),
  inspectorName: text("inspector_name").notNull(),
  inspectionType: text("inspection_type").notNull(),
  condition: text("condition").notNull(),
  functionalStatus: text("functional_status").notNull(),
  findings: text("findings"),
  recommendations: text("recommendations"),
  nextInspectionDate: timestamp("next_inspection_date"),
  status: text("status").notNull().default("completed"),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-11"),
  referenceNumber: text("reference_number"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetInspection = typeof assetInspections.$inferSelect;
export type InsertAssetInspection = typeof assetInspections.$inferInsert;

// Asset Inspection Items table (for detailed inspection line items)
export const assetInspectionItems = pgTable("asset_inspection_items", {
  id: serial("id").primaryKey(),
  inspectionId: integer("inspection_id").notNull(),
  itemDescription: text("item_description").notNull(),
  condition: text("condition").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

// Asset Maintenance Records table
export const assetMaintenanceRecords = pgTable("asset_maintenance_records", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  maintenanceDate: timestamp("maintenance_date").notNull(),
  maintenanceType: text("maintenance_type").notNull(),
  description: text("description").notNull(),
  performedBy: text("performed_by").notNull(),
  cost: real("cost"),
  supplierService: text("supplier_service"),
  partsReplaced: text("parts_replaced"),
  workCompleted: text("work_completed"),
  nextMaintenanceDate: timestamp("next_maintenance_date"),
  status: text("status").notNull().default("completed"),
  warrantyAffected: boolean("warranty_affected").notNull().default(false),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-15"),
  referenceNumber: text("reference_number"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetMaintenanceRecord = typeof assetMaintenanceRecords.$inferSelect;
export type InsertAssetMaintenanceRecord = typeof assetMaintenanceRecords.$inferInsert;

// IoT Sensors table
export const iotSensors = pgTable("iot_sensors", {
  id: serial("id").primaryKey(),
  deviceId: text("device_id").notNull().unique(),
  deviceName: text("device_name").notNull(),
  deviceType: text("device_type").notNull(),
  assetId: integer("asset_id"),
  inventoryId: integer("inventory_id"),
  location: text("location"),
  manufacturer: text("manufacturer"),
  model: text("model"),
  firmwareVersion: text("firmware_version"),
  ipAddress: text("ip_address"),
  macAddress: text("mac_address"),
  status: text("status").notNull().default("active"),
  lastCommunication: timestamp("last_communication"),
  batteryLevel: integer("battery_level"),
  configuration: json("configuration"),
  alertThresholds: json("alert_thresholds"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type IotSensor = typeof iotSensors.$inferSelect;

// Sensor Readings table
export const sensorReadings = pgTable("sensor_readings", {
  id: serial("id").primaryKey(),
  sensorId: integer("sensor_id").notNull(),
  readingType: text("reading_type").notNull(),
  value: real("value").notNull(),
  unit: text("unit").notNull(),
  timestamp: timestamp("timestamp").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  altitude: real("altitude"),
  quality: text("quality").notNull().default("good"),
  alertTriggered: boolean("alert_triggered").notNull().default(false),
  alertLevel: text("alert_level"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type SensorReading = typeof sensorReadings.$inferSelect;

// Telemetry table
export const telemetry = pgTable("telemetry", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id"),
  inventoryId: integer("inventory_id"),
  trackingType: text("tracking_type").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
  altitude: real("altitude"),
  accuracy: real("accuracy"),
  speed: real("speed"),
  heading: real("heading"),
  rfidTag: text("rfid_tag"),
  beaconId: text("beacon_id"),
  location: text("location"),
  building: text("building"),
  floor: text("floor"),
  room: text("room"),
  zone: text("zone"),
  timestamp: timestamp("timestamp").notNull(),
  deviceId: text("device_id"),
  batteryLevel: integer("battery_level"),
  signalStrength: real("signal_strength"),
  isGeofenceViolation: boolean("is_geofence_violation").notNull().default(false),
  geofenceName: text("geofence_name"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type Telemetry = typeof telemetry.$inferSelect;

// Batches table
export const batches = pgTable("batches", {
  id: serial("id").primaryKey(),
  batchNumber: text("batch_number").notNull().unique(),
  inventoryId: integer("inventory_id").notNull(),
  lotNumber: text("lot_number"),
  quantity: integer("quantity").notNull(),
  unitOfMeasure: text("unit_of_measure").notNull().default("piece"),
  manufacturingDate: timestamp("manufacturing_date"),
  expiryDate: timestamp("expiry_date"),
  receivedDate: timestamp("received_date").notNull(),
  supplierId: integer("supplier_id"),
  supplierBatchRef: text("supplier_batch_ref"),
  qualityStatus: text("quality_status").notNull().default("pending"),
  qualityInspectionDate: timestamp("quality_inspection_date"),
  qualityInspector: text("quality_inspector"),
  qualityNotes: text("quality_notes"),
  storageLocation: text("storage_location"),
  storageConditions: text("storage_conditions"),
  currentQuantity: integer("current_quantity"),
  reservedQuantity: integer("reserved_quantity").notNull().default(0),
  unitCost: real("unit_cost"),
  totalCost: real("total_cost"),
  status: text("status").notNull().default("active"),
  recallStatus: boolean("recall_status").notNull().default(false),
  recallReason: text("recall_reason"),
  recallDate: timestamp("recall_date"),
  certifications: json("certifications"),
  testResults: json("test_results"),
  kewpsForm: text("kewps_form"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Batch = typeof batches.$inferSelect;

// Sustainability table
export const sustainability = pgTable("sustainability", {
  id: serial("id").primaryKey(),
  recordType: text("record_type").notNull(),
  assetId: integer("asset_id"),
  inventoryId: integer("inventory_id"),
  department: text("department"),
  periodStart: timestamp("period_start").notNull(),
  periodEnd: timestamp("period_end").notNull(),
  metricValue: real("metric_value").notNull(),
  unit: text("unit").notNull(),
  category: text("category"),
  subcategory: text("subcategory"),
  calculationMethod: text("calculation_method"),
  emissionFactor: real("emission_factor"),
  scope: text("scope"),
  wasteType: text("waste_type"),
  disposalMethod: text("disposal_method"),
  recyclingRate: real("recycling_rate"),
  costSavings: real("cost_savings"),
  environmentalImpact: text("environmental_impact"),
  certifications: json("certifications"),
  complianceStatus: text("compliance_status").notNull().default("pending_review"),
  targetValue: real("target_value"),
  targetDate: timestamp("target_date"),
  improvementActions: text("improvement_actions"),
  verifiedBy: text("verified_by"),
  verificationDate: timestamp("verification_date"),
  notes: text("notes"),
  attachments: json("attachments"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type SustainabilityMetric = typeof sustainability.$inferSelect;

// Predictions table
export const predictions = pgTable("predictions", {
  id: serial("id").primaryKey(),
  predictionType: text("prediction_type").notNull(),
  targetId: integer("target_id"),
  targetType: text("target_type"),
  modelName: text("model_name").notNull(),
  modelVersion: text("model_version"),
  predictionDate: timestamp("prediction_date").notNull(),
  forecastPeriod: text("forecast_period"),
  forecastHorizon: integer("forecast_horizon"),
  predictedValue: real("predicted_value"),
  predictedCategory: text("predicted_category"),
  confidence: real("confidence"),
  lowerBound: real("lower_bound"),
  upperBound: real("upper_bound"),
  actualValue: real("actual_value"),
  accuracy: real("accuracy"),
  features: json("features"),
  recommendations: text("recommendations"),
  priority: text("priority").notNull().default("medium"),
  status: text("status").notNull().default("active"),
  actionTaken: text("action_taken"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Prediction = typeof predictions.$inferSelect;

// Workflows table
export const workflows = pgTable("workflows", {
  id: serial("id").primaryKey(),
  workflowName: text("workflow_name").notNull(),
  workflowType: text("workflow_type").notNull(),
  triggerType: text("trigger_type").notNull(),
  triggerConditions: json("trigger_conditions").notNull(),
  schedule: text("schedule"),
  targetType: text("target_type"),
  actions: json("actions").notNull(),
  notificationChannels: json("notification_channels"),
  recipients: json("recipients"),
  isActive: boolean("is_active").notNull().default(true),
  priority: text("priority").notNull().default("medium"),
  lastExecuted: timestamp("last_executed"),
  nextExecution: timestamp("next_execution"),
  executionCount: integer("execution_count").notNull().default(0),
  successCount: integer("success_count").notNull().default(0),
  failureCount: integer("failure_count").notNull().default(0),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Workflow = typeof workflows.$inferSelect;

// Portal Access table
export const portalAccess = pgTable("portal_access", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  supplierId: integer("supplier_id"),
  accessType: text("access_type").notNull(),
  email: text("email").notNull(),
  fullName: text("full_name").notNull(),
  company: text("company"),
  phone: text("phone"),
  permissions: json("permissions").notNull(),
  accessLevel: text("access_level").notNull().default("read_only"),
  isActive: boolean("is_active").notNull().default(true),
  activationDate: timestamp("activation_date"),
  expiryDate: timestamp("expiry_date"),
  lastLogin: timestamp("last_login"),
  loginCount: integer("login_count").notNull().default(0),
  apiKey: text("api_key"),
  ipWhitelist: json("ip_whitelist"),
  twoFactorEnabled: boolean("two_factor_enabled").notNull().default(false),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type PortalAccess = typeof portalAccess.$inferSelect;

// Feedback table
export const feedback = pgTable("feedback", {
  id: serial("id").primaryKey(),
  feedbackType: text("feedback_type").notNull(),
  relatedId: integer("related_id"),
  relatedType: text("related_type"),
  rating: integer("rating").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  submittedBy: text("submitted_by").notNull(),
  submittedDate: timestamp("submitted_date").notNull(),
  category: text("category"),
  priority: text("priority").notNull().default("medium"),
  status: text("status").notNull().default("new"),
  assignedTo: text("assigned_to"),
  response: text("response"),
  responseDate: timestamp("response_date"),
  actionTaken: text("action_taken"),
  tags: json("tags"),
  attachments: json("attachments"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Feedback = typeof feedback.$inferSelect;

// Audit Logs table
export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  timestamp: timestamp("timestamp").notNull(),
  userId: integer("user_id"),
  username: text("username").notNull(),
  action: text("action").notNull(),
  resourceType: text("resource_type").notNull(),
  resourceId: text("resource_id"),
  changes: json("changes"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  location: text("location"),
  status: text("status").notNull().default("success"),
  errorMessage: text("error_message"),
  duration: integer("duration"),
  previousHash: text("previous_hash"),
  currentHash: text("current_hash"),
  signature: text("signature"),
  verifiedAt: timestamp("verified_at"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AuditLog = typeof auditLogs.$inferSelect;

// Backups table
export const backups = pgTable("backups", {
  id: serial("id").primaryKey(),
  backupType: text("backup_type").notNull(),
  backupDate: timestamp("backup_date").notNull(),
  backupSize: real("backup_size").notNull(),
  sizeUnit: text("size_unit").notNull().default("MB"),
  location: text("location").notNull(),
  storageType: text("storage_type").notNull(),
  encryptionEnabled: boolean("encryption_enabled").notNull().default(true),
  encryptionType: text("encryption_type"),
  compressionEnabled: boolean("compression_enabled").notNull().default(true),
  compressionRatio: real("compression_ratio"),
  status: text("status").notNull(),
  startTime: timestamp("start_time"),
  endTime: timestamp("end_time"),
  duration: integer("duration"),
  recordCount: integer("record_count"),
  tablesBackedUp: json("tables_backed_up"),
  verificationDate: timestamp("verification_date"),
  verificationStatus: text("verification_status"),
  retentionDate: timestamp("retention_date"),
  autoDelete: boolean("auto_delete").notNull().default(false),
  restorable: boolean("restorable").notNull().default(true),
  checksum: text("checksum"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type Backup = typeof backups.$inferSelect;

// Purchase Orders table
export const purchaseOrders = pgTable("purchase_orders", {
  id: serial("id").primaryKey(),
  poNumber: text("po_number").notNull().unique(),
  supplierId: integer("supplier_id").notNull(),
  orderDate: timestamp("order_date").notNull(),
  expectedDeliveryDate: timestamp("expected_delivery_date"),
  actualDeliveryDate: timestamp("actual_delivery_date"),
  status: text("status").notNull().default("draft"),
  totalAmount: real("total_amount").notNull(),
  taxAmount: real("tax_amount").notNull().default(0),
  shippingCost: real("shipping_cost").notNull().default(0),
  discount: real("discount").notNull().default(0),
  grandTotal: real("grand_total").notNull(),
  currency: text("currency").notNull().default("MYR"),
  paymentTerms: text("payment_terms"),
  paymentStatus: text("payment_status").notNull().default("unpaid"),
  deliveryAddress: text("delivery_address"),
  billingAddress: text("billing_address"),
  requestedBy: text("requested_by").notNull(),
  approvedBy: text("approved_by"),
  approvalDate: timestamp("approval_date"),
  department: text("department"),
  project: text("project"),
  budgetCode: text("budget_code"),
  notes: text("notes"),
  attachments: json("attachments"),
  kewpaReference: text("kewpa_reference"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type PurchaseOrder = typeof purchaseOrders.$inferSelect;

// Purchase Order Items table
export const purchaseOrderItems = pgTable("purchase_order_items", {
  id: serial("id").primaryKey(),
  purchaseOrderId: integer("purchase_order_id").notNull(),
  itemType: text("item_type").notNull(),
  itemId: integer("item_id"),
  itemName: text("item_name").notNull(),
  description: text("description"),
  quantity: integer("quantity").notNull(),
  unitPrice: real("unit_price").notNull(),
  taxRate: real("tax_rate").notNull().default(0),
  taxAmount: real("tax_amount").notNull().default(0),
  totalPrice: real("total_price").notNull(),
  receivedQuantity: integer("received_quantity").notNull().default(0),
  unitOfMeasure: text("unit_of_measure").notNull().default("piece"),
  specifications: text("specifications"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type PurchaseOrderItem = typeof purchaseOrderItems.$inferSelect;

// Procurement Requests table
export const procurementRequests = pgTable("procurement_requests", {
  id: serial("id").primaryKey(),
  requestNumber: text("request_number").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  requestType: text("request_type").notNull(),
  priority: text("priority").notNull().default("medium"),
  requestedBy: text("requested_by").notNull(),
  department: text("department"),
  requestDate: timestamp("request_date").notNull(),
  requiredDate: timestamp("required_date"),
  estimatedCost: real("estimated_cost"),
  budgetCode: text("budget_code"),
  justification: text("justification"),
  status: text("status").notNull().default("draft"),
  reviewedBy: text("reviewed_by"),
  reviewDate: timestamp("review_date"),
  approvedBy: text("approved_by"),
  approvalDate: timestamp("approval_date"),
  rejectionReason: text("rejection_reason"),
  purchaseOrderId: integer("purchase_order_id"),
  items: json("items"),
  attachments: json("attachments"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type ProcurementRequest = typeof procurementRequests.$inferSelect;

// Vendor Contracts table
export const vendorContracts = pgTable("vendor_contracts", {
  id: serial("id").primaryKey(),
  contractNumber: text("contract_number").notNull().unique(),
  supplierId: integer("supplier_id").notNull(),
  contractType: text("contract_type").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  value: real("value").notNull(),
  currency: text("currency").notNull().default("MYR"),
  paymentSchedule: text("payment_schedule"),
  renewalTerms: text("renewal_terms"),
  autoRenewal: boolean("auto_renewal").notNull().default(false),
  status: text("status").notNull().default("draft"),
  terms: text("terms"),
  sla: text("sla"),
  performanceMetrics: json("performance_metrics"),
  penaltyClause: text("penalty_clause"),
  signedBy: text("signed_by"),
  signedDate: timestamp("signed_date"),
  reviewDate: timestamp("review_date"),
  attachments: json("attachments"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type VendorContract = typeof vendorContracts.$inferSelect;

// Work Orders table
export const workOrders = pgTable("work_orders", {
  id: serial("id").primaryKey(),
  workOrderNumber: text("work_order_number").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  workType: text("work_type").notNull(),
  priority: text("priority").notNull().default("medium"),
  assetId: integer("asset_id"),
  inventoryId: integer("inventory_id"),
  location: text("location"),
  department: text("department"),
  requestedBy: text("requested_by").notNull(),
  assignedTo: text("assigned_to"),
  assignedTeam: text("assigned_team"),
  status: text("status").notNull().default("draft"),
  scheduledStartDate: timestamp("scheduled_start_date"),
  scheduledEndDate: timestamp("scheduled_end_date"),
  actualStartDate: timestamp("actual_start_date"),
  actualEndDate: timestamp("actual_end_date"),
  estimatedHours: real("estimated_hours"),
  actualHours: real("actual_hours"),
  estimatedCost: real("estimated_cost"),
  actualCost: real("actual_cost"),
  materials: json("materials"),
  workPerformed: text("work_performed"),
  completionNotes: text("completion_notes"),
  followUpRequired: boolean("follow_up_required").notNull().default(false),
  followUpDetails: text("follow_up_details"),
  customerSignature: text("customer_signature"),
  technicianSignature: text("technician_signature"),
  attachments: json("attachments"),
  kewpaReference: text("kewpa_reference"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type WorkOrder = typeof workOrders.$inferSelect;

// Documents table
export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  documentName: text("document_name").notNull(),
  documentType: text("document_type").notNull(),
  category: text("category"),
  description: text("description"),
  fileUrl: text("file_url").notNull(),
  fileName: text("file_name").notNull(),
  fileSize: real("file_size").notNull(),
  mimeType: text("mime_type").notNull(),
  version: text("version").notNull().default("1.0"),
  relatedType: text("related_type"),
  relatedId: integer("related_id"),
  uploadedBy: text("uploaded_by").notNull(),
  uploadDate: timestamp("upload_date").notNull(),
  expiryDate: timestamp("expiry_date"),
  isConfidential: boolean("is_confidential").notNull().default(false),
  accessLevel: text("access_level").notNull().default("internal"),
  tags: json("tags"),
  checksum: text("checksum"),
  status: text("status").notNull().default("active"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Document = typeof documents.$inferSelect;

// Notifications table
export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  notificationType: text("notification_type").notNull(),
  priority: text("priority").notNull().default("medium"),
  title: text("title").notNull(),
  message: text("message").notNull(),
  recipientId: integer("recipient_id"),
  recipientEmail: text("recipient_email"),
  recipientRole: text("recipient_role"),
  relatedType: text("related_type"),
  relatedId: integer("related_id"),
  channel: text("channel").notNull(),
  status: text("status").notNull().default("pending"),
  scheduledTime: timestamp("scheduled_time"),
  sentTime: timestamp("sent_time"),
  readTime: timestamp("read_time"),
  expiryTime: timestamp("expiry_time"),
  actionRequired: boolean("action_required").notNull().default(false),
  actionUrl: text("action_url"),
  actionLabel: text("action_label"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type Notification = typeof notifications.$inferSelect;

// Integration Logs table
export const integrationLogs = pgTable("integration_logs", {
  id: serial("id").primaryKey(),
  integrationName: text("integration_name").notNull(),
  integrationType: text("integration_type").notNull(),
  action: text("action").notNull(),
  direction: text("direction").notNull(),
  status: text("status").notNull(),
  recordsProcessed: integer("records_processed").notNull().default(0),
  recordsSucceeded: integer("records_succeeded").notNull().default(0),
  recordsFailed: integer("records_failed").notNull().default(0),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time"),
  duration: integer("duration"),
  requestPayload: text("request_payload"),
  responsePayload: text("response_payload"),
  errorMessage: text("error_message"),
  errorDetails: text("error_details"),
  affectedRecords: json("affected_records"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type IntegrationLog = typeof integrationLogs.$inferSelect;

// Report Templates table
export const reportTemplates = pgTable("report_templates", {
  id: serial("id").primaryKey(),
  templateName: text("template_name").notNull(),
  templateCode: text("template_code").notNull().unique(),
  category: text("category").notNull(),
  description: text("description"),
  reportType: text("report_type").notNull(),
  dataSource: text("data_source").notNull(),
  filters: json("filters"),
  columns: json("columns"),
  groupBy: json("group_by"),
  sortBy: json("sort_by"),
  chartConfig: json("chart_config"),
  schedule: json("schedule"),
  outputFormat: json("output_format"),
  isPublic: boolean("is_public").notNull().default(false),
  createdBy: text("created_by"),
  lastModifiedBy: text("last_modified_by"),
  tags: json("tags"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type ReportTemplate = typeof reportTemplates.$inferSelect;

// E-commerce Channels table
export const ecommerceChannels = pgTable("ecommerce_channels", {
  id: serial("id").primaryKey(),
  channelName: text("channel_name").notNull(),
  channelType: text("channel_type").notNull(),
  status: text("status").notNull().default("inactive"),
  apiUrl: text("api_url"),
  apiKey: text("api_key"),
  storeId: text("store_id"),
  lastSyncTime: timestamp("last_sync_time"),
  syncFrequency: integer("sync_frequency").notNull().default(60),
  autoSync: boolean("auto_sync").notNull().default(false),
  syncInventory: boolean("sync_inventory").notNull().default(true),
  syncOrders: boolean("sync_orders").notNull().default(true),
  syncProducts: boolean("sync_products").notNull().default(true),
  inventoryMapping: json("inventory_mapping"),
  configuration: json("configuration"),
  errorLog: text("error_log"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type EcommerceChannel = typeof ecommerceChannels.$inferSelect;

// Comments table
export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  relatedType: text("related_type").notNull(),
  relatedId: integer("related_id").notNull(),
  commentText: text("comment_text").notNull(),
  commentedBy: text("commented_by").notNull(),
  commentDate: timestamp("comment_date").notNull(),
  parentCommentId: integer("parent_comment_id"),
  mentions: json("mentions"),
  attachments: json("attachments"),
  isPrivate: boolean("is_private").notNull().default(false),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Comment = typeof comments.$inferSelect;

// Tasks table
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  taskTitle: text("task_title").notNull(),
  description: text("description"),
  taskType: text("task_type").notNull(),
  priority: text("priority").notNull().default("medium"),
  status: text("status").notNull().default("pending"),
  assignedTo: text("assigned_to"),
  assignedBy: text("assigned_by").notNull(),
  relatedType: text("related_type"),
  relatedId: integer("related_id"),
  dueDate: timestamp("due_date"),
  completedDate: timestamp("completed_date"),
  estimatedHours: real("estimated_hours"),
  actualHours: real("actual_hours"),
  notes: text("notes"),
  attachments: json("attachments"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Task = typeof tasks.$inferSelect;

// Geofences table
export const geofences = pgTable("geofences", {
  id: serial("id").primaryKey(),
  geofenceName: text("geofence_name").notNull(),
  description: text("description"),
  geofenceType: text("geofence_type").notNull(),
  centerLatitude: real("center_latitude"),
  centerLongitude: real("center_longitude"),
  radius: real("radius"),
  polygonCoordinates: json("polygon_coordinates"),
  building: text("building"),
  floor: text("floor"),
  zone: text("zone"),
  isActive: boolean("is_active").notNull().default(true),
  alertOnEntry: boolean("alert_on_entry").notNull().default(true),
  alertOnExit: boolean("alert_on_exit").notNull().default(true),
  alertRecipients: json("alert_recipients"),
  allowedAssets: json("allowed_assets"),
  metadata: json("metadata"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type Geofence = typeof geofences.$inferSelect;

// Training Records table
export const trainingRecords = pgTable("training_records", {
  id: serial("id").primaryKey(),
  employeeId: integer("employee_id"),
  employeeName: text("employee_name").notNull(),
  department: text("department"),
  trainingType: text("training_type").notNull(),
  trainingTitle: text("training_title").notNull(),
  description: text("description"),
  provider: text("provider"),
  trainingDate: timestamp("training_date").notNull(),
  completionDate: timestamp("completion_date"),
  expiryDate: timestamp("expiry_date"),
  duration: real("duration"),
  status: text("status").notNull().default("scheduled"),
  score: real("score"),
  passed: boolean("passed"),
  certificateUrl: text("certificate_url"),
  certificateNumber: text("certificate_number"),
  cost: real("cost"),
  notes: text("notes"),
  attachments: json("attachments"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type TrainingRecord = typeof trainingRecords.$inferSelect;

// Custom Fields table
export const customFields = pgTable("custom_fields", {
  id: serial("id").primaryKey(),
  fieldName: text("field_name").notNull(),
  fieldLabel: text("field_label").notNull(),
  entityType: text("entity_type").notNull(),
  fieldType: text("field_type").notNull(),
  isRequired: boolean("is_required").notNull().default(false),
  defaultValue: text("default_value"),
  options: json("options"),
  validationRules: json("validation_rules"),
  displayOrder: integer("display_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdBy: text("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type CustomField = typeof customFields.$inferSelect;

// API Keys table
export const apiKeys = pgTable("api_keys", {
  id: serial("id").primaryKey(),
  keyName: text("key_name").notNull(),
  apiKey: text("api_key").notNull().unique(),
  apiSecret: text("api_secret"),
  description: text("description"),
  userId: integer("user_id"),
  applicationName: text("application_name"),
  permissions: json("permissions").notNull(),
  ipWhitelist: json("ip_whitelist"),
  rateLimit: integer("rate_limit").notNull().default(1000),
  isActive: boolean("is_active").notNull().default(true),
  expiryDate: timestamp("expiry_date"),
  lastUsed: timestamp("last_used"),
  usageCount: integer("usage_count").notNull().default(0),
  createdBy: text("created_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type ApiKey = typeof apiKeys.$inferSelect;

// =========== KEW.PA SPECIFIC TABLES ===========

// Asset Receptions table (KEW.PA-1)
export const assetReceptions = pgTable("asset_receptions", {
  id: serial("id").primaryKey(),
  receptionNumber: text("reception_number").notNull().unique(),
  receptionDate: timestamp("reception_date").notNull(),
  supplierId: integer("supplier_id"),
  purchaseOrderId: integer("purchase_order_id"),
  receivedBy: text("received_by").notNull(),
  department: text("department"),
  totalItems: integer("total_items").notNull().default(0),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-1"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetReception = typeof assetReceptions.$inferSelect;

// Asset Reception Items table
export const assetReceptionItems = pgTable("asset_reception_items", {
  id: serial("id").primaryKey(),
  receptionId: integer("reception_id").notNull(),
  assetTag: text("asset_tag"),
  itemName: text("item_name").notNull(),
  description: text("description"),
  quantity: integer("quantity").notNull().default(1),
  condition: text("condition").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetReceptionItem = typeof assetReceptionItems.$inferSelect;

// Asset Rejections table (KEW.PA-2)
export const assetRejections = pgTable("asset_rejections", {
  id: serial("id").primaryKey(),
  rejectionNumber: text("rejection_number").notNull().unique(),
  rejectionDate: timestamp("rejection_date").notNull(),
  supplierId: integer("supplier_id"),
  receptionId: integer("reception_id"),
  rejectedBy: text("rejected_by").notNull(),
  reason: text("reason").notNull(),
  totalItems: integer("total_items").notNull().default(0),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-2"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetRejection = typeof assetRejections.$inferSelect;

// Asset Rejection Items table
export const assetRejectionItems = pgTable("asset_rejection_items", {
  id: serial("id").primaryKey(),
  rejectionId: integer("rejection_id").notNull(),
  assetTag: text("asset_tag"),
  itemName: text("item_name").notNull(),
  quantity: integer("quantity").notNull().default(1),
  reason: text("reason").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetRejectionItem = typeof assetRejectionItems.$inferSelect;

// Fixed Asset Register table (KEW.PA-3)
export const fixedAssetRegister = pgTable("fixed_asset_register", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  registrationNumber: text("registration_number").notNull().unique(),
  assetClass: text("asset_class").notNull(),
  acquisitionValue: real("acquisition_value").notNull(),
  depreciationMethod: text("depreciation_method").notNull(),
  usefulLife: integer("useful_life").notNull(),
  salvageValue: real("salvage_value"),
  accumulatedDepreciation: real("accumulated_depreciation").notNull().default(0),
  netBookValue: real("net_book_value").notNull(),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-3"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type FixedAssetRegister = typeof fixedAssetRegister.$inferSelect;

// Low Value Asset Register table (KEW.PA-4)
export const lowValueAssetRegister = pgTable("low_value_asset_register", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  registrationNumber: text("registration_number").notNull().unique(),
  acquisitionValue: real("acquisition_value").notNull(),
  thresholdCategory: text("threshold_category").notNull(),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-4"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type LowValueAssetRegister = typeof lowValueAssetRegister.$inferSelect;

// Asset Components table
export const assetComponents = pgTable("asset_components", {
  id: serial("id").primaryKey(),
  parentAssetId: integer("parent_asset_id").notNull(),
  componentName: text("component_name").notNull(),
  componentType: text("component_type"),
  serialNumber: text("serial_number"),
  specifications: text("specifications"),
  condition: text("condition").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetComponent = typeof assetComponents.$inferSelect;

// Asset Location List table
export const assetLocationList = pgTable("asset_location_list", {
  id: serial("id").primaryKey(),
  locationCode: text("location_code").notNull().unique(),
  locationName: text("location_name").notNull(),
  locationType: text("location_type").notNull(),
  building: text("building"),
  floor: text("floor"),
  room: text("room"),
  department: text("department"),
  responsibleOfficer: text("responsible_officer"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetLocation = typeof assetLocationList.$inferSelect;

// Asset Loan Requests table (KEW.PA-5)
export const assetLoanRequests = pgTable("asset_loan_requests", {
  id: serial("id").primaryKey(),
  loanNumber: text("loan_number").notNull().unique(),
  requestDate: timestamp("request_date").notNull(),
  requestedBy: text("requested_by").notNull(),
  borrowerName: text("borrower_name").notNull(),
  borrowerDepartment: text("borrower_department"),
  purpose: text("purpose").notNull(),
  loanStartDate: timestamp("loan_start_date").notNull(),
  expectedReturnDate: timestamp("expected_return_date").notNull(),
  actualReturnDate: timestamp("actual_return_date"),
  status: text("status").notNull().default("pending"),
  approvedBy: text("approved_by"),
  approvalDate: timestamp("approval_date"),
  notes: text("notes"),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-5"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetLoanRequest = typeof assetLoanRequests.$inferSelect;

// Asset Loan Request Items table
export const assetLoanRequestItems = pgTable("asset_loan_request_items", {
  id: serial("id").primaryKey(),
  loanRequestId: integer("loan_request_id").notNull(),
  assetId: integer("asset_id").notNull(),
  conditionAtLoan: text("condition_at_loan").notNull(),
  conditionAtReturn: text("condition_at_return"),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetLoanRequestItem = typeof assetLoanRequestItems.$inferSelect;

// Asset Damage Reports table
export const assetDamageReports = pgTable("asset_damage_reports", {
  id: serial("id").primaryKey(),
  reportNumber: text("report_number").notNull().unique(),
  assetId: integer("asset_id").notNull(),
  reportDate: timestamp("report_date").notNull(),
  reportedBy: text("reported_by").notNull(),
  damageType: text("damage_type").notNull(),
  damageDescription: text("damage_description").notNull(),
  damageCause: text("damage_cause"),
  estimatedRepairCost: real("estimated_repair_cost"),
  actualRepairCost: real("actual_repair_cost"),
  responsibleParty: text("responsible_party"),
  status: text("status").notNull().default("reported"),
  actionTaken: text("action_taken"),
  notes: text("notes"),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-10"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetDamageReport = typeof assetDamageReports.$inferSelect;

// Asset Transfers table (KEW.PA-6)
export const assetTransfers = pgTable("asset_transfers", {
  id: serial("id").primaryKey(),
  transferNumber: text("transfer_number").notNull().unique(),
  assetId: integer("asset_id").notNull(),
  transferDate: timestamp("transfer_date").notNull(),
  fromDepartment: text("from_department").notNull(),
  toDepartment: text("to_department").notNull(),
  fromLocation: text("from_location"),
  toLocation: text("to_location"),
  fromResponsible: text("from_responsible").notNull(),
  toResponsible: text("to_responsible").notNull(),
  transferReason: text("transfer_reason").notNull(),
  condition: text("condition").notNull(),
  approvedBy: text("approved_by"),
  approvalDate: timestamp("approval_date"),
  status: text("status").notNull().default("pending"),
  notes: text("notes"),
  kewpaForm: text("kewpa_form").notNull().default("KEW.PA-6"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetTransfer = typeof assetTransfers.$inferSelect;

// Asset Placements table
export const assetPlacements = pgTable("asset_placements", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  placementDate: timestamp("placement_date").notNull(),
  location: text("location").notNull(),
  building: text("building"),
  floor: text("floor"),
  room: text("room"),
  department: text("department").notNull(),
  responsibleOfficer: text("responsible_officer").notNull(),
  placementType: text("placement_type").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  notes: text("notes"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type AssetPlacement = typeof assetPlacements.$inferSelect;

// System Settings table
export const systemSettings = pgTable("system_settings", {
  id: serial("id").primaryKey(),
  settingKey: text("setting_key").notNull().unique(),
  settingValue: text("setting_value").notNull(),
  settingType: text("setting_type").notNull(),
  category: text("category").notNull(),
  description: text("description"),
  isEditable: boolean("is_editable").notNull().default(true),
  updatedBy: text("updated_by"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow()
});

export type SystemSetting = typeof systemSettings.$inferSelect;

// Audit Trail table (enhanced version for KEW.PA compliance)
export const auditTrail = pgTable("audit_trail", {
  id: serial("id").primaryKey(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
  userId: integer("user_id"),
  username: text("username").notNull(),
  action: text("action").notNull(),
  module: text("module").notNull(),
  recordType: text("record_type").notNull(),
  recordId: integer("record_id"),
  oldValues: json("old_values"),
  newValues: json("new_values"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  kewpaForm: text("kewpa_form"),
  complianceLevel: text("compliance_level").notNull().default("standard")
});

export type AuditTrail = typeof auditTrail.$inferSelect;

// Report tables for KEW.PA compliance

// Asset Status Report
export const assetStatusReport = pgTable("asset_status_report", {
  id: serial("id").primaryKey(),
  reportDate: timestamp("report_date").notNull(),
  totalAssets: integer("total_assets").notNull(),
  activeAssets: integer("active_assets").notNull(),
  inactiveAssets: integer("inactive_assets").notNull(),
  maintenanceAssets: integer("maintenance_assets").notNull(),
  disposedAssets: integer("disposed_assets").notNull(),
  totalValue: real("total_value").notNull(),
  departmentBreakdown: json("department_breakdown"),
  categoryBreakdown: json("category_breakdown"),
  generatedBy: text("generated_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetStatusReport = typeof assetStatusReport.$inferSelect;

// Fixed Asset Summary
export const fixedAssetSummary = pgTable("fixed_asset_summary", {
  id: serial("id").primaryKey(),
  reportDate: timestamp("report_date").notNull(),
  totalFixedAssets: integer("total_fixed_assets").notNull(),
  totalAcquisitionValue: real("total_acquisition_value").notNull(),
  totalAccumulatedDepreciation: real("total_accumulated_depreciation").notNull(),
  totalNetBookValue: real("total_net_book_value").notNull(),
  classBreakdown: json("class_breakdown"),
  departmentBreakdown: json("department_breakdown"),
  generatedBy: text("generated_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type FixedAssetSummary = typeof fixedAssetSummary.$inferSelect;

// Low Value Asset Summary
export const lowValueAssetSummary = pgTable("low_value_asset_summary", {
  id: serial("id").primaryKey(),
  reportDate: timestamp("report_date").notNull(),
  totalLowValueAssets: integer("total_low_value_assets").notNull(),
  totalValue: real("total_value").notNull(),
  categoryBreakdown: json("category_breakdown"),
  departmentBreakdown: json("department_breakdown"),
  generatedBy: text("generated_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type LowValueAssetSummary = typeof lowValueAssetSummary.$inferSelect;

// Asset Inspection Report
export const assetInspectionReport = pgTable("asset_inspection_report", {
  id: serial("id").primaryKey(),
  reportDate: timestamp("report_date").notNull(),
  periodStart: timestamp("period_start").notNull(),
  periodEnd: timestamp("period_end").notNull(),
  totalInspections: integer("total_inspections").notNull(),
  byType: json("by_type"),
  byCondition: json("by_condition"),
  actionRequired: integer("action_required").notNull(),
  generatedBy: text("generated_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetInspectionReport = typeof assetInspectionReport.$inferSelect;

// Asset Maintenance Report
export const assetMaintenanceReport = pgTable("asset_maintenance_report", {
  id: serial("id").primaryKey(),
  reportDate: timestamp("report_date").notNull(),
  periodStart: timestamp("period_start").notNull(),
  periodEnd: timestamp("period_end").notNull(),
  totalMaintenanceRecords: integer("total_maintenance_records").notNull(),
  totalMaintenanceCost: real("total_maintenance_cost").notNull(),
  byType: json("by_type"),
  byAssetCategory: json("by_asset_category"),
  upcomingMaintenance: integer("upcoming_maintenance").notNull(),
  generatedBy: text("generated_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetMaintenanceReport = typeof assetMaintenanceReport.$inferSelect;

// Asset Transfer Report
export const assetTransferReport = pgTable("asset_transfer_report", {
  id: serial("id").primaryKey(),
  reportDate: timestamp("report_date").notNull(),
  periodStart: timestamp("period_start").notNull(),
  periodEnd: timestamp("period_end").notNull(),
  totalTransfers: integer("total_transfers").notNull(),
  byDepartment: json("by_department"),
  byStatus: json("by_status"),
  pendingApprovals: integer("pending_approvals").notNull(),
  generatedBy: text("generated_by").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow()
});

export type AssetTransferReport = typeof assetTransferReport.$inferSelect;