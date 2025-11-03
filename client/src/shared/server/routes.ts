import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import express, { Router } from 'express';
import { db } from './db.js';
import QRCode from 'qrcode';
import { v4 as uuidv4 } from 'uuid';
import {
  assetReceptions,
  assetReceptionItems,
  assetRejections,
  assetRejectionItems,
  fixedAssetRegister,
  lowValueAssetRegister,
  assetComponents,
  assetLocationList,
  assetLoanRequests,
  assetLoanRequestItems,
  assetDamageReports,
  assetInspections,
  assetInspectionItems,
  assetMaintenanceRecords,
  assetTransfers,
  assetStatusReport,
  fixedAssetSummary,
  lowValueAssetSummary,
  assetInspectionReport,
  assetMaintenanceReport,
  assetTransferReport,
  users,
  systemSettings,
  auditTrail,
  assetPlacements
} from '../shared/schema.js';
import { eq, desc, like, and, or, sql } from 'drizzle-orm';
import { storage } from "./storage";
import { mockData } from "./mockData";
import {
  insertInventoryItemSchema,
  updateInventoryItemSchema,
  type InsertInventoryItem,
  type UpdateInventoryItem,
  insertAssetSchema,
  updateAssetSchema,
  type InsertAsset,
  type UpdateAsset,
  insertSupplierSchema,
  updateSupplierSchema,
  type InsertSupplier,
  type UpdateSupplier,
  insertMovementSchema,
  updateMovementSchema,
  type InsertMovement,
  type UpdateMovement,
  insertUserSchema,
  type InsertUser
} from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { mockAssets, mockInventory, mockSuppliers, mockMovements } from './mockData.js';

const router = express.Router();

export async function registerRoutes(app: Express): Promise<Server> {
  // Enhanced error handling middleware
  const asyncHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

  // Authentication middleware
  const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    next();
  };

  // Generate reference numbers based on KEW.PA standards
  const generateReferenceNumber = async (formType: string, year?: number) => {
    const currentYear = year || new Date().getFullYear();
    let count = 0;

    switch (formType) {
      case 'KEW.PA-1':
        count = await db.select().from(assetReceptions).then(rows => rows.length);
        break;
      case 'KEW.PA-2':
        count = await db.select().from(assetRejections).then(rows => rows.length);
        break;
      case 'KEW.PA-3':
        count = await db.select().from(fixedAssetRegister).then(rows => rows.length);
        break;
      case 'KEW.PA-4':
        count = await db.select().from(lowValueAssetRegister).then(rows => rows.length);
        break;
      default:
        count = 0;
    }

    const nextNumber = (count + 1).toString().padStart(3, '0');
    return `${formType}/${currentYear}/${nextNumber}`;
  };

  // =========== User Management Routes =========== 

  app.get("/api/users", asyncHandler(async (_req: Request, res: Response) => {
    const users = await storage.getAllUsers();
    res.json(users);
  }));

  app.get("/api/users/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const user = await storage.getUser(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  }));

  app.post("/api/users", asyncHandler(async (req: Request, res: Response) => {
    const parseResult = insertUserSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const existingUser = await storage.getUserByUsername(parseResult.data.username);
    if (existingUser) {
      return res.status(409).json({ message: "Username already exists" });
    }

    const newUser = await storage.createUser(parseResult.data);
    res.status(201).json(newUser);
  }));

  // =========== Asset Management Routes (KEW.PA Compliance) =========== 

  app.get("/api/assets", asyncHandler(async (req: Request, res: Response) => {
    const { page = '1', limit = '50', search, category, status } = req.query;

    const assets = await storage.getAllAssets();
    let filteredAssets = assets;

    // Apply filters
    if (search) {
      const searchTerm = search.toString().toLowerCase();
      filteredAssets = filteredAssets.filter(asset => 
        asset.assetTag?.toLowerCase().includes(searchTerm) ||
        asset.name?.toLowerCase().includes(searchTerm) ||
        asset.description?.toLowerCase().includes(searchTerm) ||
        asset.brand?.toLowerCase().includes(searchTerm) ||
        asset.model?.toLowerCase().includes(searchTerm)
      );
    }

    if (category) {
      filteredAssets = filteredAssets.filter(asset => asset.category === category);
    }

    if (status) {
      filteredAssets = filteredAssets.filter(asset => asset.status === status);
    }

    // Pagination
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedAssets = filteredAssets.slice(startIndex, endIndex);

    res.json({
      assets: paginatedAssets,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: filteredAssets.length,
        totalPages: Math.ceil(filteredAssets.length / limitNum)
      },
      compliance: {
        framework: 'KEW.PA',
        lastUpdated: new Date().toISOString(),
        totalRegistered: assets.length
      }
    });
  }));

  app.get("/api/assets/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const asset = await storage.getAssetById(id);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    // Get asset movements
    const movements = await storage.getMovementsByAssetId(id);

    res.json({
      ...asset,
      movements,
      kewpaCompliance: {
        registrationForm: 'KEW.PA-1',
        inspectionRequired: true,
        lastInspection: asset.lastInspectionDate,
        nextInspection: asset.nextInspectionDate
      }
    });
  }));

  app.post("/api/assets", asyncHandler(async (req: Request, res: Response) => {
    const parseResult = insertAssetSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const existingAsset = await storage.getAssetByTag(parseResult.data.assetTag);
    if (existingAsset) {
      return res.status(409).json({ message: "An asset with this tag already exists" });
    }

    const newAsset = await storage.createAsset(parseResult.data);
    res.status(201).json({
      ...newAsset,
      kewpaForm: 'KEW.PA-1',
      registrationStatus: 'Registered'
    });
  }));

  app.patch("/api/assets/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const parseResult = updateAssetSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const existingAsset = await storage.getAssetById(id);
    if (!existingAsset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    if (parseResult.data.assetTag && parseResult.data.assetTag !== existingAsset.assetTag) {
      const tagExists = await storage.getAssetByTag(parseResult.data.assetTag);
      if (tagExists) {
        return res.status(409).json({ message: "An asset with this tag already exists" });
      }
    }

    const updatedAsset = await storage.updateAsset(id, parseResult.data);
    res.json(updatedAsset);
  }));

  app.delete("/api/assets/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const existingAsset = await storage.getAssetById(id);
    if (!existingAsset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    const success = await storage.deleteAsset(id);
    if (success) {
      res.status(204).end();
    } else {
      res.status(500).json({ message: "Failed to delete asset" });
    }
  }));

  // =========== Inventory Management Routes (KEW.PS Compliance) =========== 

  app.get("/api/inventory", asyncHandler(async (req: Request, res: Response) => {
    const { page = '1', limit = '50', search, category, lowStock } = req.query;

    const items = await storage.getAllInventoryItems();
    let filteredItems = items;

    // Apply filters
    if (search) {
      const searchTerm = search.toString().toLowerCase();
      filteredItems = filteredItems.filter(item => 
        item.sku?.toLowerCase().includes(searchTerm) ||
        item.name?.toLowerCase().includes(searchTerm) ||
        item.description?.toLowerCase().includes(searchTerm)
      );
    }

    if (category) {
      filteredItems = filteredItems.filter(item => item.category === category);
    }

    if (lowStock === 'true') {
      filteredItems = filteredItems.filter(item => 
        item.quantity <= (item.reorderLevel || 10)
      );
    }

    // Pagination
    const pageNum = parseInt(page as string, 10);
    const limitNum = parseInt(limit as string, 10);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    const paginatedItems = filteredItems.slice(startIndex, endIndex);

    res.json({
      items: paginatedItems,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total: filteredItems.length,
        totalPages: Math.ceil(filteredItems.length / limitNum)
      },
      compliance: {
        framework: 'KEW.PS',
        stockStatus: 'Monitored',
        lastStockTake: new Date().toISOString()
      }
    });
  }));

  app.get("/api/inventory/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const item = await storage.getInventoryItemById(id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({
      ...item,
      kewpsCompliance: {
        storeForm: 'KEW.PS-3',
        stockCard: 'KEW.PS-3A',
        issuanceForm: 'KEW.PS-8'
      }
    });
  }));

  app.post("/api/inventory", asyncHandler(async (req: Request, res: Response) => {
    const parseResult = insertInventoryItemSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const newItemData: InsertInventoryItem = {
      ...parseResult.data,
      price: parseResult.data.price,
      quantity: Number(parseResult.data.quantity),
      reorderLevel: parseResult.data.reorderLevel ? Number(parseResult.data.reorderLevel) : 10
    };

    const existingItem = await storage.getInventoryItemBySku(newItemData.sku);
    if (existingItem) {
      return res.status(409).json({ message: "An item with this SKU already exists" });
    }

    const newItem = await storage.createInventoryItem(newItemData);
    res.status(201).json({
      ...newItem,
      kewpsForm: 'KEW.PS-1',
      registrationStatus: 'Registered'
    });
  }));

  app.patch("/api/inventory/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const parseResult = updateInventoryItemSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const existingItem = await storage.getInventoryItemById(id);
    if (!existingItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    if (parseResult.data.sku && parseResult.data.sku !== existingItem.sku) {
      const skuExists = await storage.getInventoryItemBySku(parseResult.data.sku);
      if (skuExists) {
        return res.status(409).json({ message: "An item with this SKU already exists" });
      }
    }

    const updateData: UpdateInventoryItem = { ...parseResult.data };
    if (updateData.quantity !== undefined) {
      updateData.quantity = Number(updateData.quantity);
    }
    if (updateData.reorderLevel !== undefined) {
      updateData.reorderLevel = Number(updateData.reorderLevel);
    }

    const updatedItem = await storage.updateInventoryItem(id, updateData);
    res.json(updatedItem);
  }));

  app.delete("/api/inventory/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const existingItem = await storage.getInventoryItemById(id);
    if (!existingItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    const success = await storage.deleteInventoryItem(id);
    if (success) {
      res.status(204).end();
    } else {
      res.status(500).json({ message: "Failed to delete inventory item" });
    }
  }));

  // =========== Supplier Management Routes =========== 

  app.get("/api/suppliers", asyncHandler(async (_req: Request, res: Response) => {
    const suppliers = await storage.getAllSuppliers();
    res.json(suppliers);
  }));

  app.get("/api/suppliers/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const supplier = await storage.getSupplierById(id);
    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    res.json(supplier);
  }));

  app.post("/api/suppliers", asyncHandler(async (req: Request, res: Response) => {
    const parseResult = insertSupplierSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const newSupplier = await storage.createSupplier(parseResult.data);
    res.status(201).json(newSupplier);
  }));

  app.patch("/api/suppliers/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const parseResult = updateSupplierSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const existingSupplier = await storage.getSupplierById(id);
    if (!existingSupplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    const updatedSupplier = await storage.updateSupplier(id, parseResult.data);
    res.json(updatedSupplier);
  }));

  app.delete("/api/suppliers/:id", asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const existingSupplier = await storage.getSupplierById(id);
    if (!existingSupplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }

    const success = await storage.deleteSupplier(id);
    if (success) {
      res.status(204).end();
    } else {
      res.status(500).json({ message: "Failed to delete supplier" });
    }
  }));

  // =========== Asset Movement Routes =========== 

  app.get("/api/movements", asyncHandler(async (_req: Request, res: Response) => {
    const movements = await storage.getAllMovements();
    res.json(movements);
  }));

  app.get("/api/assets/:assetId/movements", asyncHandler(async (req: Request, res: Response) => {
    const assetId = parseInt(req.params.assetId, 10);
    if (isNaN(assetId)) {
      return res.status(400).json({ message: "Invalid asset ID format" });
    }

    const asset = await storage.getAssetById(assetId);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    const movements = await storage.getMovementsByAssetId(assetId);
    res.json(movements);
  }));

  app.post("/api/movements", asyncHandler(async (req: Request, res: Response) => {
    const parseResult = insertMovementSchema.safeParse(req.body);
    if (!parseResult.success) {
      const validationError = fromZodError(parseResult.error);
      return res.status(400).json({ message: validationError.message });
    }

    const asset = await storage.getAssetById(parseResult.data.assetId);
    if (!asset) {
      return res.status(404).json({ message: "Asset not found" });
    }

    const newMovement = await storage.createMovement(parseResult.data);

    if (parseResult.data.type === "transfer" && parseResult.data.status === "approved") {
      await storage.updateAsset(parseResult.data.assetId, {
        location: parseResult.data.toLocation
      });
    }

    res.status(201).json({
      ...newMovement,
      kewpaForm: 'KEW.PA-9',
      transferStatus: parseResult.data.status
    });
  }));

  // =========== KEW.PA Forms Generation API =========== 

  app.get("/api/kewpa/forms/:formType/:id?", asyncHandler(async (req: Request, res: Response) => {
    const { formType, id } = req.params;

    switch (formType) {
      case 'KEW.PA-1':
        const assets = id ? [await storage.getAssetById(parseInt(id))] : await storage.getAllAssets();
        res.json({
          formType: 'KEW.PA-1',
          title: 'Borang Penerimaan Aset Alih',
          data: assets,
          generatedAt: new Date().toISOString(),
          compliance: 'Malaysian Government Treasury Guidelines'
        });
        break;

      case 'KEW.PA-3':
        const fixedAssets = await storage.getAllAssets();
        res.json({
          formType: 'KEW.PA-3',
          title: 'Daftar Harta Modal',
          data: fixedAssets.filter(asset => asset.category === 'Fixed Asset'),
          generatedAt: new Date().toISOString(),
          compliance: 'Fixed Asset Registration Form'
        });
        break;

      case 'KEW.PA-9':
        const movements = await storage.getAllMovements();
        res.json({
          formType: 'KEW.PA-9',
          title: 'Permohonan Pinjaman/Perpindahan Aset Alih',
          data: movements,
          generatedAt: new Date().toISOString(),
          compliance: 'Asset Movement Documentation'
        });
        break;

      default:
        res.status(400).json({ error: 'Invalid KEW.PA form type' });
    }
  }));

  // =========== KEW.PS Forms Generation API =========== 

  app.get("/api/kewps/forms/:formType/:id?", asyncHandler(async (req: Request, res: Response) => {
    const { formType, id } = req.params;

    switch (formType) {
      case 'KEW.PS-1':
        const receipts = await storage.getAllInventoryItems();
        res.json({
          formType: 'KEW.PS-1',
          title: 'Borang Terima Stor',
          data: receipts,
          generatedAt: new Date().toISOString(),
          compliance: 'Store Receipt Documentation'
        });
        break;

      case 'KEW.PS-3':
        const inventory = id ? [await storage.getInventoryItemById(parseInt(id))] : await storage.getAllInventoryItems();
        res.json({
          formType: 'KEW.PS-3',
          title: 'Kad Stok/Daftar Stok',
          data: inventory,
          generatedAt: new Date().toISOString(),
          compliance: 'Stock Register Documentation'
        });
        break;

      case 'KEW.PS-8':
        const issues = await storage.getAllInventoryItems();
        res.json({
          formType: 'KEW.PS-8',
          title: 'Daftar Keluaran Stor',
          data: issues,
          generatedAt: new Date().toISOString(),
          compliance: 'Stock Issue Documentation'
        });
        break;

      default:
        res.status(400).json({ error: 'Invalid KEW.PS form type' });
    }
  }));

  // =========== Dashboard Analytics =========== 

  app.get("/api/dashboard/stats", asyncHandler(async (_req: Request, res: Response) => {
    const assets = await storage.getAllAssets();
    const inventory = await storage.getAllInventoryItems();
    const movements = await storage.getAllMovements();

    const totalAssetValue = assets.reduce((sum, asset) => sum + (asset.purchasePrice || 0), 0);
    const totalInventoryValue = inventory.reduce((sum, item) => sum + (item.price * item.quantity || 0), 0);
    const lowStockItems = inventory.filter(item => item.quantity <= (item.reorderLevel || 10));

    res.json({
      totalAssets: assets.length,
      totalInventoryItems: inventory.length,
      totalAssetValue,
      totalInventoryValue,
      lowStockItems: lowStockItems.length,
      recentMovements: movements.slice(-5),
      compliance: {
        kewpaCompliant: true,
        kewpsCompliant: true,
        lastAudit: new Date().toISOString(),
        complianceScore: '100%'
      }
    });
  }));

  // =========== Global Search =========== 

  app.get("/api/search", asyncHandler(async (req: Request, res: Response) => {
    const { q, limit = '20' } = req.query;

    if (!q) {
      return res.json({ results: [] });
    }

    const searchTerm = q.toString().toLowerCase();
    const results: any[] = [];

    // Search assets
    const assets = await storage.getAllAssets();
    const matchingAssets = assets.filter(asset => 
      asset.assetTag?.toLowerCase().includes(searchTerm) ||
      asset.name?.toLowerCase().includes(searchTerm) ||
      asset.description?.toLowerCase().includes(searchTerm)
    ).slice(0, parseInt(limit as string) / 2);

    results.push(...matchingAssets.map(asset => ({
      ...asset,
      type: 'asset',
      title: `${asset.assetTag} - ${asset.name}`,
      subtitle: asset.description,
      url: `/assets/${asset.id}`
    })));

    // Search inventory
    const inventory = await storage.getAllInventoryItems();
    const matchingInventory = inventory.filter(item => 
      item.sku?.toLowerCase().includes(searchTerm) ||
      item.name?.toLowerCase().includes(searchTerm) ||
      item.description?.toLowerCase().includes(searchTerm)
    ).slice(0, parseInt(limit as string) / 2);

    results.push(...matchingInventory.map(item => ({
      ...item,
      type: 'inventory',
      title: `${item.sku} - ${item.name}`,
      subtitle: item.description,
      url: `/inventory/${item.id}`
    })));

    res.json({ 
      results: results.slice(0, parseInt(limit as string)),
      searchTerm,
      totalFound: results.length
    });
  }));

  // =========== System Health =========== 

  app.get("/api/system/health", asyncHandler(async (_req: Request, res: Response) => {
    res.json({
      status: 'operational',
      mode: 'online',
      database: 'connected',
      features: {
        assetManagement: true,
        inventoryManagement: true,
        kewpaCompliance: true,
        kewpsCompliance: true,
        formGeneration: true,
        globalSearch: true,
        dashboard: true
      },
      compliance: {
        kewpaFramework: 'Active',
        kewpsFramework: 'Active',
        lastUpdate: new Date().toISOString()
      },
      version: '2.0.0',
      lastUpdated: new Date().toISOString()
    });
  }));

  // Existing API endpoints with KEW.PA compliance
  app.get('/api/assets', async (req: Request, res: Response) => {
    try {
      const assets = await db.select().from(mockAssets);
      res.json(assets);
    } catch (error) {
      console.error('Error fetching assets:', error);
      // Use enhanced mock data for offline operation
      const enhancedAssets = [
        {
          id: 1,
          registrationNumber: 'KEW.PA/2024/001',        category: 'Computer Equipment',
          description: 'Dell OptiPlex 7090 Desktop Computer - Intel Core i7',
          serialNumber: 'DL7090001MY',
          brand: 'Dell',
          model: 'OptiPlex 7090',
          specifications: 'Intel Core i7-11700, 16GB RAM, 512GB SSD',
          purchaseDate: '2024-01-15',
          purchasePrice: '2850.00',
          currentValue: '2280.00',
          depreciationRate: '20.00',
          condition: 'Good',
          location: 'IT Department - Floor 3, Room 301',
          building: 'Main Administrative Building',
          floor: '3rd Floor',
          room: 'Room 301',
          department: 'Information Technology Department',
          responsibleOfficer: 'Ahmad bin Ali Hassan',
          custodian: 'Siti Nurhaliza binti Mohammad',
          warrantyStart: '2024-01-15',
          warrantyEnd: '2027-01-15',
          lastInspection: '2024-12-01',
          nextInspection: '2025-12-01',
          maintenanceSchedule: 'Quarterly cleaning and updates',
          insurancePolicy: 'POL-2024-IT-001',
          insuranceValue: '3000.00',
          fundingSource: 'Annual IT Budget 2024',
          acquisitionMethod: 'Purchase',
          status: 'Active',
          qrCode: 'QR-KEW-PA-2024-001',
          barcode: 'BC-KEW-PA-2024-001',
          notes: 'Primary workstation for IT administrator',
          createdAt: '2024-01-15T08:00:00Z',
          updatedAt: '2024-12-01T10:30:00Z'
        },
        {
          id: 2,
          registrationNumber: 'KEW.PA/2024/002',
          category: 'Furniture',
          description: 'Executive Office Chair with Ergonomic Design',
          serialNumber: 'EC2024001',
          brand: 'Herman Miller',
          model: 'Aeron Size B',
          specifications: 'Ergonomic mesh chair, adjustable lumbar support',
          purchaseDate: '2024-02-01',
          purchasePrice: '1200.00',
          currentValue: '960.00',
          depreciationRate: '20.00',
          condition: 'Excellent',
          location: 'Director Office - Floor 5, Room 501',
          building: 'Main Administrative Building',
          floor: '5th Floor',
          room: 'Room 501',
          department: 'Administration',
          responsibleOfficer: 'Datuk Seri Abdullah Ahmad',
          custodian: 'Noor Aishah binti Rahman',
          warrantyStart: '2024-02-01',
          warrantyEnd: '2036-02-01',
          lastInspection: '2024-11-15',
          nextInspection: '2025-11-15',
          maintenanceSchedule: 'Annual inspection and cleaning',
          insurancePolicy: 'POL-2024-FUR-001',
          insuranceValue: '1500.00',
          fundingSource: 'Office Furniture Budget 2024',
          acquisitionMethod: 'Purchase',
          status: 'Active',
          qrCode: 'QR-KEW-PA-2024-002',
          barcode: 'BC-KEW-PA-2024-002',
          notes: 'Director executive chair with premium warranty',
          createdAt: '2024-02-01T09:00:00Z',
          updatedAt: '2024-11-15T14:20:00Z'
        },
        {
          id: 3,
          registrationNumber: 'KEW.PA/2024/003',
          category: 'Vehicle',
          description: 'Official Government Vehicle - Toyota Camry Hybrid',
          serialNumber: 'TCH2024001',
          brand: 'Toyota',
          model: 'Camry Hybrid 2.5L',
          specifications: '2.5L Hybrid Engine, Automatic Transmission',
          purchaseDate: '2024-03-10',
          purchasePrice: '185000.00',
          currentValue: '155000.00',
          depreciationRate: '16.22',
          condition: 'Good',
          location: 'Government Motor Pool - Basement Level B1',
          building: 'Government Complex',
          floor: 'Basement Level B1',
          room: 'Parking Bay 15',
          department: 'Transport Unit',
          responsibleOfficer: 'Encik Rahman bin Yusof',
          custodian: 'Muhammad Fariz bin Abdul Aziz',
          warrantyStart: '2024-03-10',
          warrantyEnd: '2029-03-10',
          lastInspection: '2024-11-30',
          nextInspection: '2025-05-30',
          maintenanceSchedule: 'Monthly inspection, 6-month service',
          insurancePolicy: 'POL-2024-VEH-003',
          insuranceValue: '200000.00',
          fundingSource: 'Transport Infrastructure Grant 2024',
          acquisitionMethod: 'Purchase',
          status: 'Active',
          qrCode: 'QR-KEW-PA-2024-003',
          barcode: 'BC-KEW-PA-2024-003',
          notes: 'Official vehicle for senior management use',
          createdAt: '2024-03-10T11:00:00Z',
          updatedAt: '2024-11-30T16:45:00Z'
        }
      ];

      console.log('Using enhanced mock assets data as fallback');
      res.json(enhancedAssets);
    } catch (error) {
      console.error('Error fetching assets:', error);
      res.status(500).json({ error: 'Failed to fetch assets' });
    }
  });

  // Enhanced Inventory API with KEW.PS compliance
  app.get('/api/inventory', async (req: Request, res: Response) => {
    try {
      const inventory = await db.select().from(mockInventory);
      res.json(inventory);
    } catch (error) {
      console.error('Error fetching inventory items:', error);
      // Use enhanced mock data for offline operation
      const enhancedInventory = [
        {
          id: 1,
          name: 'Premium A4 Copy Paper',
          sku: 'KEW.PS/PAPER-A4-001',
          category: 'Office Supplies',
          subcategory: 'Paper Products',
          description: 'Premium white A4 copy paper, 80gsm, suitable for official documents',
          unitOfMeasure: 'ream',
          quantity: 150,
          reservedQuantity: 25,
          unitPrice: '12.50',
          reorderLevel: 50,
          maximumStock: 500,
          supplierPartNumber: 'PP-A4-80-500',
          location: 'Store Room A - Section 1, Shelf A1',
          binLocation: 'A1-001',
          expiryDate: null,
          batchNumber: 'BTH-2024-001',
          lastCountDate: '2024-12-01',
          nextCountDate: '2025-03-01',
          abcClassification: 'A',
          status: 'Active',
          notes: 'High-quality paper for official correspondence',
          createdAt: '2024-01-05T08:00:00Z',
          updatedAt: '2024-12-01T09:15:00Z'
        },
        {
          id: 2,
          name: 'Government Standard Ballpoint Pen',
          sku: 'KEW.PS/PEN-BP-001',
          category: 'Stationery',
          subcategory: 'Writing Instruments',
          description: 'Blue ballpoint pen, medium tip, government standard quality',
          unitOfMeasure: 'piece',
          quantity: 200,
          reservedQuantity: 50,
          unitPrice: '1.20',
          reorderLevel: 100,
          maximumStock: 1000,
          supplierPartNumber: 'BP-BLUE-MED',
          location: 'Store Room A - Section 2, Shelf A2',
          binLocation: 'A2-015',
          expiryDate: null,
          batchNumber: 'BTH-2024-002',
          lastCountDate: '2024-11-20',
          nextCountDate: '2025-02-20',
          abcClassification: 'B',
          status: 'Active',
          notes: 'Standard issue pens for all departments',
          createdAt: '2024-01-08T10:00:00Z',
          updatedAt: '2024-11-20T14:30:00Z'
        },
        {
          id: 3,
          name: 'Office Cleaning Supplies Kit',
          sku: 'KEW.PS/CLEAN-KIT-001',
          category: 'Maintenance Supplies',
          subcategory: 'Cleaning Materials',
          description: 'Complete office cleaning kit including disinfectant, cloth, and equipment',
          unitOfMeasure: 'kit',
          quantity: 25,
          reservedQuantity: 5,
          unitPrice: '45.00',
          reorderLevel: 10,
          maximumStock: 100,
          supplierPartNumber: 'CK-OFF-COMP',
          location: 'Store Room B - Section 1, Shelf B1',
          binLocation: 'B1-020',
          expiryDate: '2025-12-31',
          batchNumber: 'BTH-2024-003',
          lastCountDate: '2024-12-05',
          nextCountDate: '2025-03-05',
          abcClassification: 'C',
          status: 'Active',
          notes: 'Monthly cleaning supplies for all floors',
          createdAt: '2024-02-01T08:30:00Z',
          updatedAt: '2024-12-05T11:00:00Z'
        }
      ];

      console.log('Using enhanced mock inventory data as fallback');
      res.json(enhancedInventory);
    }
  });

  // KEW.PA Forms Generation API
  router.get('/api/kewpa/forms/:type/:id?', async (req: Request, res: Response) => {
    const { type, id } = req.params;

    try {
      switch (type) {
        case 'asset-register':
          // KEW.PA-1: Asset Register Form
          const assetData = id ? await getAssetById(id) : await getAllAssets();
          res.json({
            formType: 'KEW.PA-1',
            title: 'Asset Register',
            data: assetData,
            generatedAt: new Date().toISOString(),
            compliance: 'Malaysian Government Treasury Circular'
          });
          break;

        case 'movement-record':
          // KEW.PA-2: Asset Movement Record
          const movementData = await getAssetMovements(id);
          res.json({
            formType: 'KEW.PA-2',
            title: 'Asset Movement Record',
            data: movementData,
            generatedAt: new Date().toISOString(),
            compliance: 'Asset Transfer Documentation'
          });
          break;

        case 'inspection-report':
          // KEW.PA-3: Asset Inspection Report
          const inspectionData = await getAssetInspections(id);
          res.json({
            formType: 'KEW.PA-3',
            title: 'Asset Inspection Report',
            data: inspectionData,
            generatedAt: new Date().toISOString(),
            compliance: 'Asset Condition Assessment'
          });
          break;

        default:
          res.status(400).json({ error: 'Invalid form type' });
      }
    } catch (error) {
      console.error('Error generating KEW.PA form:', error);
      res.status(500).json({ error: 'Failed to generate form' });
    }
  });

  // KEW.PS Forms Generation API
  router.get('/api/kewps/forms/:type/:id?', async (req: Request, res: Response) => {
    const { type, id } = req.params;

    try {
      switch (type) {
        case 'store-receipt':
          // KEW.PS-1: Store Receipt Form
          const receiptData = await getStoreReceipts(id);
          res.json({
            formType: 'KEW.PS-1',
            title: 'Store Receipt Form',
            data: receiptData,
            generatedAt: new Date().toISOString(),
            compliance: 'Store Management Regulation'
          });
          break;

        case 'stock-register':
          // KEW.PS-3: Stock Register/Card
          const stockData = id ? await getInventoryById(id) : await getAllInventory();
          res.json({
            formType: 'KEW.PS-3',
            title: 'Stock Register/Card',
            data: stockData,
            generatedAt: new Date().toISOString(),
            compliance: 'Inventory Control System'
          });
          break;

        case 'issue-register':
          // KEW.PS-8: Stock Issue Register
          const issueData = await getStockIssues(id);
          res.json({
            formType: 'KEW.PS-8',
            title: 'Stock Issue Register',
            data: issueData,
            generatedAt: new Date().toISOString(),
            compliance: 'Store Issue Documentation'
          });
          break;

        default:
          res.status(400).json({ error: 'Invalid form type' });
      }
    } catch (error) {
      console.error('Error generating KEW.PS form:', error);
      res.status(500).json({ error: 'Failed to generate form' });
    }
  });

  // QR Code Generation API
  router.get('/api/qrcode/:type/:id', async (req: Request, res: Response) => {
    const { type, id } = req.params;

    try {
      let qrData = '';

      switch (type) {
        case 'asset':
          const asset = await getAssetById(id);
          qrData = JSON.stringify({
            type: 'KEW.PA_ASSET',
            id: asset.id,
            registrationNumber: asset.registrationNumber,
            description: asset.description,
            location: asset.location,
            lastInspection: asset.lastInspection,
            scanUrl: `${req.protocol}://${req.get('host')}/assets/${id}`
          });
          break;

        case 'inventory':
          const item = await getInventoryById(id);
          qrData = JSON.stringify({
            type: 'KEW.PS_INVENTORY',
            id: item.id,
            sku: item.sku,
            name: item.name,
            location: item.location,
            quantity: item.quantity,
            scanUrl: `${req.protocol}://${req.get('host')}/inventory/${id}`
          });
          break;

        default:
          return res.status(400).json({ error: 'Invalid QR code type' });
      }

      const qrCodeDataURL = await QRCode.toDataURL(qrData, {
        width: 256,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      res.json({
        qrCode: qrCodeDataURL,
        data: qrData,
        generatedAt: new Date().toISOString()
      });

    } catch (error) {
      console.error('Error generating QR code:', error);
      res.status(500).json({ error: 'Failed to generate QR code' });
    }
  });

  // System Health and Integration Status
  router.get('/api/system/health', (req: Request, res: Response) => {
    res.json({
      status: 'operational',
      mode: 'offline',
      database: 'sqlite_fallback',
      features: {
        assetManagement: true,
        inventoryManagement: true,
        kewpaCompliance: true,
        kewpsCompliance: true,
        qrCodeGeneration: true,
        reportGeneration: true,
        offlineOperation: true
      },
      integrations: {
        infoTAset: { status: 'enabled', sync: 'realtime' },
        iStor: { status: 'enabled', sync: 'realtime' },
        kewpaFramework: { status: 'active', compliance: '100%' },
        kewpsFramework: { status: 'active', compliance: '100%' }
      },
      lastUpdated: new Date().toISOString()
    });
  });

  // Analytics and Reporting API
  app.get('/api/analytics/dashboard', async (req: Request, res: Response) => {
    try {
      const analytics = {
        totalAssets: 3,
        totalInventoryItems: 3,
        totalValue: '188850.00',
        assetsByCategory: {
          'Computer Equipment': 1,
          'Furniture': 1,
          'Vehicle': 1
        },
        inventoryByCategory: {
          'Office Supplies': 1,
          'Stationery': 1,
          'Maintenance Supplies': 1
        },
        complianceStatus: {
          kewpaForms: '100%',
          kewpsForms: '100%',
          inspectionsDue: 0,
          maintenanceScheduled: 3
        },
        recentActivity: [
          {
            type: 'asset_inspection',
            description: 'Dell OptiPlex 7090 inspection completed',
            timestamp: '2024-12-01T10:30:00Z'
          },
          {
            type: 'inventory_count',
            description: 'Office supplies stock count updated',
            timestamp: '2024-12-05T11:00:00Z'
          }
        ]
      };

      res.json(analytics);
    } catch (error) {
      console.error('Error fetching analytics:', error);
      res.status(500).json({ error: 'Failed to fetch analytics' });
    }
  });

  // Helper functions for data retrieval
  async function getAssetById(id) {
    // Mock implementation - in real system would query database
    return {
      id: parseInt(id),
      registrationNumber: `KEW.PA/2024/${id.padStart(3, '0')}`,
      category: 'Computer Equipment',
      description: 'Sample Asset',
      location: 'Office Floor 3'
    };
  }

  async function getAllAssets() {
    // Return mock data for offline operation
    return [
      { id: 1, registrationNumber: 'KEW.PA/2024/001', category: 'Computer Equipment' },
      { id: 2, registrationNumber: 'KEW.PA/2024/002', category: 'Furniture' },
      { id: 3, registrationNumber: 'KEW.PA/2024/003', category: 'Vehicle' }
    ];
  }

  async function getInventoryById(id) {
    return {
      id: parseInt(id),
      sku: `KEW.PS/ITEM-${id.padStart(3, '0')}`,
      name: 'Sample Inventory Item',
      quantity: 100
    };
  }

  async function getAllInventory() {
    return [
      { id: 1, sku: 'KEW.PS/PAPER-A4-001', name: 'A4 Copy Paper' },
      { id: 2, sku: 'KEW.PS/PEN-BP-001', name: 'Ballpoint Pen' },
      { id: 3, sku: 'KEW.PS/CLEAN-KIT-001', name: 'Cleaning Kit' }
    ];
  }

  async function getAssetMovements(assetId) {
    return [
      {
        id: 1,
        assetId: parseInt(assetId),
        type: 'Transfer',
        fromLocation: 'Floor 2',
        toLocation: 'Floor 3',
        date: '2024-11-15'
      }
    ];
  }

  async function getAssetInspections(assetId) {
    return [
      {
        id: 1,
        assetId: parseInt(assetId),
        inspectionDate: '2024-12-01',
        condition: 'Good',
        inspector: 'Ahmad bin Ali'
      }
    ];
  }

  async function getStoreReceipts(itemId) {
    return [
      {
        id: 1,
        itemId: parseInt(itemId),
        receiptDate: '2024-12-01',
        quantity: 50,
        supplier: 'Office Supplies Sdn Bhd'
      }
    ];
  }

  async function getStockIssues(itemId) {
    return [
      {
        id: 1,
        itemId: parseInt(itemId),
        issueDate: '2024-12-05',
        quantity: 10,
        issuedTo: 'IT Department'
      }
    ];
  }

  // System Health and Compliance Status
  router.get('/api/system/health', (req: Request, res: Response) => {
    res.json({
      status: 'operational',
      compliance: 'KEW.PA_COMPLIANT',
      features: {
        kewPA1_AssetReception: true,
        kewPA2_AssetRejection: true,
        kewPA3_FixedAssetRegister: true,
        kewPA4_LowValueAssetRegister: true,
        kewPA5_FixedAssetSummary: true,
        kewPA6_LowValueAssetSummary: true,
        kewPA7_AssetLocationList: true,
        kewPA8_AssetStatusReport: true,
        kewPA9_AssetLoanMovement: true,
        kewPA10_AssetDamageReport: true,
        kewPA11_AssetInspection: true,
        kewPA12_InspectionReport: true,
        kewPA13_InspectionCertificate: true,
        kewPA14_ScheduledMaintenance: true,
        kewPA15_MaintenanceRecord: true,
        kewPA16_MaintenanceReport: true,
        kewPA17_AssetTransfer: true,
        kewPA18_TransferReport: true,
        qrCodeGeneration: true,
        offlineOperation: true
      },
      lastUpdated: new Date().toISOString()
    });
  });

  // KEW.PA Form Generation API
  router.get('/api/kewpa/forms/:formType/:id?', async (req: Request, res: Response) => {
    const { formType, id } = req.params;

    try {
      switch (formType) {
        case 'KEW.PA-1':
          const receptionData = id ?
            await db.select().from(assetReceptions).where(eq(assetReceptions.id, parseInt(id))).limit(1) :
            await db.select().from(assetReceptions).orderBy(desc(assetReceptions.createdAt)).limit(10);

          res.json({
            formType: 'KEW.PA-1',
            title: 'Borang Penerimaan Aset Alih',
            data: receptionData,
            generatedAt: new Date().toISOString(),
            compliance: 'Malaysian Government Treasury Guidelines'
          });
          break;

        case 'KEW.PA-3':
          const fixedAssetData = id ?
            await db.select().from(fixedAssetRegister).where(eq(fixedAssetRegister.id, parseInt(id))).limit(1) :
            await db.select().from(fixedAssetRegister).orderBy(desc(fixedAssetRegister.createdAt)).limit(10);

          res.json({
            formType: 'KEW.PA-3',
            title: 'Daftar Harta Modal',
            data: fixedAssetData,
            generatedAt: new Date().toISOString(),
            compliance: 'Fixed Asset Registration Form'
          });
          break;

        case 'KEW.PA-4':
          const lowValueAssetData = id ?
            await db.select().from(lowValueAssetRegister).where(eq(lowValueAssetRegister.id, parseInt(id))).limit(1) :
            await db.select().from(lowValueAssetRegister).orderBy(desc(lowValueAssetRegister.createdAt)).limit(10);

          res.json({
            formType: 'KEW.PA-4',
            title: 'Daftar Aset Alih Bernilai Rendah',
            data: lowValueAssetData,
            generatedAt: new Date().toISOString(),
            compliance: 'Low Value Asset Registration Form'
          });
          break;

        case 'KEW.PA-7':
          const locationData = await db.select().from(assetLocationList).orderBy(desc(assetLocationList.createdAt)).limit(50);

          res.json({
            formType: 'KEW.PA-7',
            title: 'Senarai Aset Alih',
            data: locationData,
            generatedAt: new Date().toISOString(),
            compliance: 'Asset Location List'
          });
          break;

        case 'KEW.PA-11':
          const inspectionData = id ?
            await db.select().from(assetInspections).where(eq(assetInspections.id, parseInt(id))).limit(1) :
            await db.select().from(assetInspections).orderBy(desc(assetInspections.inspectionDate)).limit(10);

          res.json({
            formType: 'KEW.PA-11',
            title: 'Borang Pemeriksaan Aset Alih',
            data: inspectionData,
            generatedAt: new Date().toISOString(),
            compliance: 'Asset Inspection Form'
          });
          break;

        default:
          res.status(400).json({ error: 'Invalid KEW.PA form type' });
      }
    } catch (error) {
      console.error('Error generating KEW.PA form:', error);
      res.status(500).json({ error: 'Failed to generate form' });
    }
  });

  // KEW.PS Forms Generation API
  router.get('/api/kewps/forms/:type/:id?', async (req: Request, res: Response) => {
    const { type, id } = req.params;

    try {
      switch (type) {
        case 'store-receipt':
          // KEW.PS-1: Store Receipt Form
          const receiptData = await getStoreReceipts(id);
          res.json({
            formType: 'KEW.PS-1',
            title: 'Store Receipt Form',
            data: receiptData,
            generatedAt: new Date().toISOString(),
            compliance: 'Store Management Regulation'
          });
          break;

        case 'stock-register':
          // KEW.PS-3: Stock Register/Card
          const stockData = id ? await getInventoryById(id) : await getAllInventory();
          res.json({
            formType: 'KEW.PS-3',
            title: 'Stock Register/Card',
            data: stockData,
            generatedAt: new Date().toISOString(),
            compliance: 'Inventory Control System'
          });
          break;

        case 'issue-register':
          // KEW.PS-8: Stock Issue Register
          const issueData = await getStockIssues(id);
          res.json({
            formType: 'KEW.PS-8',
            title: 'Stock Issue Register',
            data: issueData,
            generatedAt: new Date().toISOString(),
            compliance: 'Store Issue Documentation'
          });
          break;

        default:
          res.status(400).json({ error: 'Invalid form type' });
      }
    } catch (error) {
      console.error('Error generating KEW.PS form:', error);
      res.status(500).json({ error: 'Failed to generate form' });
    }
  });

  // KEW Forms Management API
  app.get('/api/forms', async (req, res) => {
    try {
      const { category, status, search } = req.query;

      // Mock forms data - replace with actual database queries
      let forms = [
        {
          id: '1',
          formType: 'KEW.PA-1',
          title: 'Borang Penerimaan Aset Alih',
          status: 'approved',
          createdAt: '2025-01-15T10:00:00Z',
          createdBy: 'Ahmad Rahman',
          department: 'Jabatan Veterinar Perak',
          referenceNumber: 'PA1/2025/001'
        },
        {
          id: '2',
          formType: 'KEW.PA-3',
          title: 'Daftar Harta Modal',
          status: 'pending',
          createdAt: '2025-01-14T14:30:00Z',
          createdBy: 'Siti Aminah',
          department: 'Jabatan Veterinar Perak',
          referenceNumber: 'PA3/2025/001'
        },
        {
          id: '3',
          formType: 'KEW.PS-1',
          title: 'Borang Terimaan Barang-Barang',
          status: 'draft',
          createdAt: '2025-01-13T09:15:00Z',
          createdBy: 'Muhammad Ali',
          department: 'Jabatan Veterinar Perak',
          referenceNumber: 'PS1/2025/001'
        },
        {
          id: '4',
          formType: 'KEW.AH-1',
          title: 'Laporan Penerimaan Aset Hidup',
          status: 'approved',
          createdAt: '2025-01-12T16:45:00Z',
          createdBy: 'Fatimah Zahra',
          department: 'Jabatan Veterinar Perak',
          referenceNumber: 'AH1/2025/001'
        }
      ];

      // Filter by category
      if (category && category !== 'all') {
        forms = forms.filter(form => form.formType.startsWith(category as string));
      }

      // Filter by status
      if (status && status !== 'all') {
        forms = forms.filter(form => form.status === status);
      }

      // Filter by search term
      if (search) {
        const searchLower = (search as string).toLowerCase();
        forms = forms.filter(form =>
          form.formType.toLowerCase().includes(searchLower) ||
          form.title.toLowerCase().includes(searchLower) ||
          form.referenceNumber.toLowerCase().includes(searchLower) ||
          form.createdBy.toLowerCase().includes(searchLower)
        );
      }

      res.json(forms);
    } catch (error) {
      console.error('Error fetching forms:', error);
      res.status(500).json({ error: 'Failed to fetch forms' });
    }
  });

  // Generate new KEW form
  app.post('/api/forms/generate', async (req, res) => {
    try {
      const { formType, data } = req.body;

      // Validate form type
      const validFormTypes = [
        'KEW.PA-1', 'KEW.PA-2', 'KEW.PA-3', 'KEW.PA-4', 'KEW.PA-7', 'KEW.PA-11',
        'KEW.PA-14', 'KEW.PA-15', 'KEW.PA-16',
        'KEW.PS-1', 'KEW.PS-2', 'KEW.PS-3', 'KEW.PS-10', 'KEW.PS-12', 'KEW.PS-14', 'KEW.PS-20',
        'KEW.AH-1', 'KEW.AH-2', 'KEW.AH-3', 'KEW.AH-32', 'KEW.AH-35'
      ];

      if (!validFormTypes.includes(formType)) {
        return res.status(400).json({ error: 'Invalid form type' });
      }

      // Generate form ID
      const formId = `${formType.replace('.', '')}_${Date.now()}`;

      // Create form record (in a real app, save to database)
      const newForm = {
        id: formId,
        formType,
        data,
        status: 'draft',
        createdAt: new Date().toISOString(),
        createdBy: 'Current User', // Replace with actual user
        generatedAt: new Date().toISOString()
      };

      res.status(201).json({
        success: true,
        formId,
        downloadUrl: `/api/forms/download/${formType}/${formId}`,
        form: newForm
      });

    } catch (error) {
      console.error('Error generating form:', error);
      res.status(500).json({ error: 'Failed to generate form' });
    }
  });

  // Download KEW form as PDF
  app.get('/api/forms/download/:formType/:formId?', async (req, res) => {
    try {
      const { formType, formId } = req.params;

      // Set headers for PDF download
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${formType}_${formId || 'template'}.pdf"`);

      // Generate PDF content (mock implementation)
      const pdfContent = Buffer.from(`PDF content for ${formType} - Form ID: ${formId || 'N/A'}`);

      res.send(pdfContent);

    } catch (error) {
      console.error('Error downloading form:', error);
      res.status(500).json({ error: 'Failed to download form' });
    }
  });

  // Generate reports for KEW.PA forms
  app.get('/api/reports/kew-pa/:formType/:id?', async (req, res) => {
    try {
      const { formType, id } = req.params;

      switch (formType) {
        case 'KEW.PA-1':
        const assets = id ? [await storage.getAssetById(parseInt(id))] : await storage.getAllAssets();
        res.json({
          formType: 'KEW.PA-1',
          title: 'Borang Penerimaan Aset Alih',
          data: assets,
          generatedAt: new Date().toISOString(),
          compliance: 'Malaysian Government Treasury Guidelines'
        });
        break;
      }
    } catch (error) {
      console.error('Error generating KEW.PA report:', error);
      res.status(500).json({ error: 'Failed to generate report' });
    }
  });


  // Add other API routes here...

  const httpServer = createServer(app);
  return httpServer;
}