import { pgTable, text, serial, decimal, integer, boolean, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name"),
  department: text("department"),
  role: text("role").default("user"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  fullName: true,
  department: true,
  role: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Assets Schema (Based on G-ASSET system)
export const assets = pgTable("assets", {
  id: serial("id").primaryKey(),
  assetTag: text("asset_tag").notNull().unique(),
  name: text("name").notNull(),
  description: text("description"),
  category: text("category").notNull(),
  type: text("type").notNull(), // e.g., Harta Modal, Aset Bernilai Rendah
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  purchaseDate: date("purchase_date").notNull(),
  supplier: text("supplier"),
  location: text("location"),
  department: text("department"),
  status: text("status").notNull().default("active"), // active, maintenance, disposed
  condition: text("condition").default("good"), // good, fair, poor
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertAssetSchema = createInsertSchema(assets)
  .omit({ id: true, createdAt: true, updatedAt: true });

export const updateAssetSchema = createInsertSchema(assets)
  .omit({ id: true, createdAt: true, updatedAt: true })
  .partial();

export type InsertAsset = z.infer<typeof insertAssetSchema>;
export type UpdateAsset = z.infer<typeof updateAssetSchema>;
export type Asset = typeof assets.$inferSelect;

// Asset Movement (for tracking loans, transfers, etc.)
export const assetMovements = pgTable("asset_movements", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  fromLocation: text("from_location").notNull(),
  toLocation: text("to_location").notNull(),
  requestedBy: integer("requested_by").notNull(), // user id
  approvedBy: integer("approved_by"), // user id
  requestDate: timestamp("request_date").defaultNow(),
  approvalDate: timestamp("approval_date"),
  returnDate: timestamp("return_date"), // for loans
  expectedReturnDate: date("expected_return_date"), // for loans
  type: text("type").notNull(), // loan, transfer, maintenance
  status: text("status").notNull().default("pending"), // pending, approved, rejected, returned
  notes: text("notes"),
});

export const insertMovementSchema = createInsertSchema(assetMovements)
  .omit({ id: true, approvalDate: true, returnDate: true });

export const updateMovementSchema = createInsertSchema(assetMovements)
  .omit({ id: true, requestDate: true })
  .partial();

export type InsertMovement = z.infer<typeof insertMovementSchema>;
export type UpdateMovement = z.infer<typeof updateMovementSchema>;
export type AssetMovement = typeof assetMovements.$inferSelect;

// Suppliers
export const suppliers = pgTable("suppliers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  contactPerson: text("contact_person"),
  phone: text("phone"),
  email: text("email"),
  address: text("address"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertSupplierSchema = createInsertSchema(suppliers)
  .omit({ id: true, createdAt: true, updatedAt: true });

export const updateSupplierSchema = createInsertSchema(suppliers)
  .omit({ id: true, createdAt: true, updatedAt: true })
  .partial();

export type InsertSupplier = z.infer<typeof insertSupplierSchema>;
export type UpdateSupplier = z.infer<typeof updateSupplierSchema>;
export type Supplier = typeof suppliers.$inferSelect;

// Legacy Inventory Items Schema - keeping for backward compatibility
export const inventoryItems = pgTable("inventory_items", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  sku: text("sku").notNull().unique(),
  description: text("description"),
  category: text("category").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  quantity: integer("quantity").notNull().default(0),
  reorderLevel: integer("reorder_level").default(10),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertInventoryItemSchema = createInsertSchema(inventoryItems)
  .omit({ id: true, createdAt: true, updatedAt: true });

export const updateInventoryItemSchema = createInsertSchema(inventoryItems)
  .omit({ id: true, createdAt: true, updatedAt: true })
  .partial();

export type InsertInventoryItem = z.infer<typeof insertInventoryItemSchema>;
export type UpdateInventoryItem = z.infer<typeof updateInventoryItemSchema>;
export type InventoryItem = typeof inventoryItems.$inferSelect;

// Validation schema for frontend form with additional validation rules
export const inventoryItemFormSchema = insertInventoryItemSchema.extend({
  name: z.string().min(1, "Name is required"),
  sku: z.string().min(1, "SKU is required"),
  category: z.string().min(1, "Category is required"),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0, {
    message: "Price must be a valid number",
  }),
  quantity: z.string().refine((val) => !isNaN(parseInt(val)) && parseInt(val) >= 0, {
    message: "Quantity must be a valid number",
  }),
  reorderLevel: z.string().refine((val) => val === "" || (!isNaN(parseInt(val)) && parseInt(val) >= 0), {
    message: "Reorder level must be a valid number",
  }).optional(),
});

// Asset validation schema for frontend form
export const assetFormSchema = insertAssetSchema.extend({
  name: z.string().min(1, "Name is required"),
  assetTag: z.string().min(1, "Asset tag is required"),
  category: z.string().min(1, "Category is required"),
  type: z.string().min(1, "Asset type is required"),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0, {
    message: "Price must be a valid number",
  }),
  purchaseDate: z.string().min(1, "Purchase date is required"),
});

// The inventory filter type for search and filtering
export type InventoryFilter = {
  search?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  stockStatus?: 'all' | 'in-stock' | 'low-stock' | 'out-of-stock';
  dateAdded?: string;
};

// The asset filter type for search and filtering
export type AssetFilter = {
  search?: string;
  category?: string;
  type?: string;
  department?: string;
  location?: string;
  status?: string;
  condition?: string;
  minPrice?: string;
  maxPrice?: string;
  purchaseDateFrom?: string;
  purchaseDateTo?: string;
};

// ============= COMPREHENSIVE SYSTEM TABLES =============

// Locations (Multi-location support)
export const locations = pgTable("locations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  type: text("type").notNull(), // warehouse, office, store
  address: text("address"),
  city: text("city"),
  state: text("state"),
  country: text("country"),
  contactPerson: text("contact_person"),
  phone: text("phone"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertLocationSchema = createInsertSchema(locations).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertLocation = z.infer<typeof insertLocationSchema>;
export type Location = typeof locations.$inferSelect;

// Purchase Orders
export const purchaseOrders = pgTable("purchase_orders", {
  id: serial("id").primaryKey(),
  poNumber: text("po_number").notNull().unique(),
  supplierId: integer("supplier_id").notNull(),
  locationId: integer("location_id"),
  orderDate: date("order_date").notNull(),
  expectedDeliveryDate: date("expected_delivery_date"),
  actualDeliveryDate: date("actual_delivery_date"),
  totalAmount: decimal("total_amount", { precision: 12, scale: 2 }).notNull(),
  status: text("status").notNull().default("draft"), // draft, pending, approved, ordered, partially_received, received, cancelled
  approvedBy: integer("approved_by"),
  approvalDate: timestamp("approval_date"),
  notes: text("notes"),
  createdBy: integer("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertPurchaseOrderSchema = createInsertSchema(purchaseOrders).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertPurchaseOrder = z.infer<typeof insertPurchaseOrderSchema>;
export type PurchaseOrder = typeof purchaseOrders.$inferSelect;

// Purchase Order Items
export const purchaseOrderItems = pgTable("purchase_order_items", {
  id: serial("id").primaryKey(),
  poId: integer("po_id").notNull(),
  itemType: text("item_type").notNull(), // 'inventory' or 'asset'
  itemId: integer("item_id"), // Reference to inventory or asset
  description: text("description").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 12, scale: 2 }).notNull(),
  receivedQuantity: integer("received_quantity").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPurchaseOrderItemSchema = createInsertSchema(purchaseOrderItems).omit({ id: true, createdAt: true });
export type InsertPurchaseOrderItem = z.infer<typeof insertPurchaseOrderItemSchema>;
export type PurchaseOrderItem = typeof purchaseOrderItems.$inferSelect;

// Maintenance Schedules
export const maintenanceSchedules = pgTable("maintenance_schedules", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  scheduleName: text("schedule_name").notNull(),
  maintenanceType: text("maintenance_type").notNull(), // preventive, corrective, predictive
  frequency: text("frequency").notNull(), // daily, weekly, monthly, quarterly, yearly
  frequencyValue: integer("frequency_value").default(1),
  lastPerformed: timestamp("last_performed"),
  nextDue: timestamp("next_due").notNull(),
  assignedTo: integer("assigned_to"),
  isActive: boolean("is_active").default(true),
  notes: text("notes"),
  createdBy: integer("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertMaintenanceScheduleSchema = createInsertSchema(maintenanceSchedules).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertMaintenanceSchedule = z.infer<typeof insertMaintenanceScheduleSchema>;
export type MaintenanceSchedule = typeof maintenanceSchedules.$inferSelect;

// Work Orders (Maintenance)
export const workOrders = pgTable("work_orders", {
  id: serial("id").primaryKey(),
  workOrderNumber: text("work_order_number").notNull().unique(),
  assetId: integer("asset_id").notNull(),
  scheduleId: integer("schedule_id"), // null if not from schedule
  title: text("title").notNull(),
  description: text("description"),
  priority: text("priority").notNull().default("medium"), // low, medium, high, critical
  status: text("status").notNull().default("open"), // open, in_progress, on_hold, completed, cancelled
  workType: text("work_type").notNull(), // preventive, corrective, inspection
  assignedTo: integer("assigned_to"),
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  actualCost: decimal("actual_cost", { precision: 10, scale: 2 }),
  estimatedHours: decimal("estimated_hours", { precision: 5, scale: 2 }),
  actualHours: decimal("actual_hours", { precision: 5, scale: 2 }),
  scheduledDate: timestamp("scheduled_date"),
  completedDate: timestamp("completed_date"),
  notes: text("notes"),
  createdBy: integer("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertWorkOrderSchema = createInsertSchema(workOrders).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertWorkOrder = z.infer<typeof insertWorkOrderSchema>;
export type WorkOrder = typeof workOrders.$inferSelect;

// Disposal Requests
export const disposalRequests = pgTable("disposal_requests", {
  id: serial("id").primaryKey(),
  requestNumber: text("request_number").notNull().unique(),
  itemType: text("item_type").notNull(), // 'asset' or 'inventory'
  itemId: integer("item_id").notNull(),
  reason: text("reason").notNull(), // obsolete, damaged, excess, expired
  disposalMethod: text("disposal_method").notNull(), // auction, donation, destruction, sale, recycling
  estimatedValue: decimal("estimated_value", { precision: 10, scale: 2 }),
  actualValue: decimal("actual_value", { precision: 10, scale: 2 }),
  status: text("status").notNull().default("pending"), // pending, approved, rejected, in_progress, completed
  requestedBy: integer("requested_by").notNull(),
  requestDate: timestamp("request_date").defaultNow(),
  approvedBy: integer("approved_by"),
  approvalDate: timestamp("approval_date"),
  completedDate: timestamp("completed_date"),
  notes: text("notes"),
  documents: text("documents").array(), // File paths or URLs
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertDisposalRequestSchema = createInsertSchema(disposalRequests).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertDisposalRequest = z.infer<typeof insertDisposalRequestSchema>;
export type DisposalRequest = typeof disposalRequests.$inferSelect;

// Stock Adjustments
export const stockAdjustments = pgTable("stock_adjustments", {
  id: serial("id").primaryKey(),
  inventoryItemId: integer("inventory_item_id").notNull(),
  adjustmentType: text("adjustment_type").notNull(), // increase, decrease, transfer, verification
  quantityBefore: integer("quantity_before").notNull(),
  quantityAdjusted: integer("quantity_adjusted").notNull(),
  quantityAfter: integer("quantity_after").notNull(),
  reason: text("reason").notNull(),
  locationId: integer("location_id"),
  approvedBy: integer("approved_by"),
  approvalDate: timestamp("approval_date"),
  notes: text("notes"),
  createdBy: integer("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertStockAdjustmentSchema = createInsertSchema(stockAdjustments).omit({ id: true, createdAt: true });
export type InsertStockAdjustment = z.infer<typeof insertStockAdjustmentSchema>;
export type StockAdjustment = typeof stockAdjustments.$inferSelect;

// Audit Logs (Compliance)
export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id"),
  action: text("action").notNull(), // create, update, delete, approve, reject
  entityType: text("entity_type").notNull(), // asset, inventory, po, disposal, etc.
  entityId: integer("entity_id").notNull(),
  changes: text("changes"), // JSON string of changes
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({ id: true, timestamp: true });
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;

// Stock Alerts
export const stockAlerts = pgTable("stock_alerts", {
  id: serial("id").primaryKey(),
  inventoryItemId: integer("inventory_item_id").notNull(),
  alertType: text("alert_type").notNull(), // low_stock, out_of_stock, reorder
  threshold: integer("threshold"),
  currentQuantity: integer("current_quantity").notNull(),
  isResolved: boolean("is_resolved").default(false),
  resolvedBy: integer("resolved_by"),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertStockAlertSchema = createInsertSchema(stockAlerts).omit({ id: true, createdAt: true });
export type InsertStockAlert = z.infer<typeof insertStockAlertSchema>;
export type StockAlert = typeof stockAlerts.$inferSelect;

// IoT Sensor Data
export const sensorData = pgTable("sensor_data", {
  id: serial("id").primaryKey(),
  assetId: integer("asset_id").notNull(),
  sensorType: text("sensor_type").notNull(), // temperature, humidity, location, vibration, pressure
  value: decimal("value", { precision: 10, scale: 4 }).notNull(),
  unit: text("unit").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 8 }),
  longitude: decimal("longitude", { precision: 11, scale: 8 }),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertSensorDataSchema = createInsertSchema(sensorData).omit({ id: true, timestamp: true });
export type InsertSensorData = z.infer<typeof insertSensorDataSchema>;
export type SensorData = typeof sensorData.$inferSelect;

// Reports Configuration
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  reportName: text("report_name").notNull(),
  reportType: text("report_type").notNull(), // asset_utilization, inventory_turnover, maintenance_cost, disposal_summary
  parameters: text("parameters"), // JSON string of report parameters
  schedule: text("schedule"), // cron expression or 'manual'
  format: text("format").notNull(), // pdf, excel, csv
  recipients: text("recipients").array(), // email addresses
  lastGenerated: timestamp("last_generated"),
  createdBy: integer("created_by").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertReportSchema = createInsertSchema(reports).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Report = typeof reports.$inferSelect;
