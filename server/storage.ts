import { 
  users, type User, type InsertUser,
  assets, type Asset, type InsertAsset, type UpdateAsset,
  assetMovements, type AssetMovement, type InsertMovement, type UpdateMovement,
  suppliers, type Supplier, type InsertSupplier, type UpdateSupplier,
  inventoryItems, type InventoryItem, type InsertInventoryItem, type UpdateInventoryItem
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, like, gte, lte } from "drizzle-orm";

export interface IStorage {
  // User Operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, user: Partial<InsertUser>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  
  // Inventory CRUD Operations
  getAllInventoryItems(): Promise<InventoryItem[]>;
  getInventoryItemById(id: number): Promise<InventoryItem | undefined>;
  getInventoryItemBySku(sku: string): Promise<InventoryItem | undefined>;
  createInventoryItem(item: InsertInventoryItem): Promise<InventoryItem>;
  updateInventoryItem(id: number, item: UpdateInventoryItem): Promise<InventoryItem | undefined>;
  deleteInventoryItem(id: number): Promise<boolean>;

  // Asset CRUD Operations
  getAllAssets(): Promise<Asset[]>;
  getAssetById(id: number): Promise<Asset | undefined>;
  getAssetByTag(assetTag: string): Promise<Asset | undefined>;
  createAsset(asset: InsertAsset): Promise<Asset>;
  updateAsset(id: number, asset: UpdateAsset): Promise<Asset | undefined>;
  deleteAsset(id: number): Promise<boolean>;
  
  // Supplier CRUD Operations
  getAllSuppliers(): Promise<Supplier[]>;
  getSupplierById(id: number): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: number, supplier: UpdateSupplier): Promise<Supplier | undefined>;
  deleteSupplier(id: number): Promise<boolean>;
  
  // Asset Movement Operations
  getAllMovements(): Promise<AssetMovement[]>;
  getMovementsByAssetId(assetId: number): Promise<AssetMovement[]>;
  getMovementById(id: number): Promise<AssetMovement | undefined>;
  createMovement(movement: InsertMovement): Promise<AssetMovement>;
  updateMovement(id: number, movement: UpdateMovement): Promise<AssetMovement | undefined>;
  deleteMovement(id: number): Promise<boolean>;
}

// In-memory storage implementation
export class MemoryStorage implements IStorage {
  private users: User[] = [];
  private inventoryItems: InventoryItem[] = [];
  private assets: Asset[] = [];
  private suppliers: Supplier[] = [];
  private movements: AssetMovement[] = [];
  private nextUserId = 1;
  private nextInventoryId = 1;
  private nextAssetId = 1;
  private nextSupplierId = 1;
  private nextMovementId = 1;

  // User Operations
  async getUser(id: number): Promise<User | undefined> {
    return this.users.find(u => u.id === id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return this.users.find(u => u.username === username);
  }

  async createUser(user: InsertUser): Promise<User> {
    const newUser: User = {
      id: this.nextUserId++,
      ...user,
      fullName: user.fullName ?? null,
      department: user.department ?? null,
      role: user.role ?? null,
    };
    this.users.push(newUser);
    return newUser;
  }

  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return undefined;
    this.users[index] = { ...this.users[index], ...userData };
    return this.users[index];
  }

  async getAllUsers(): Promise<User[]> {
    return [...this.users];
  }

  // Inventory Operations
  async getAllInventoryItems(): Promise<InventoryItem[]> {
    return [...this.inventoryItems].sort((a, b) => 
      (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getInventoryItemById(id: number): Promise<InventoryItem | undefined> {
    return this.inventoryItems.find(item => item.id === id);
  }

  async getInventoryItemBySku(sku: string): Promise<InventoryItem | undefined> {
    return this.inventoryItems.find(item => item.sku === sku);
  }

  async createInventoryItem(item: InsertInventoryItem): Promise<InventoryItem> {
    const now = new Date();
    const newItem: InventoryItem = {
      id: this.nextInventoryId++,
      ...item,
      description: item.description ?? null,
      quantity: item.quantity ?? 0,
      reorderLevel: item.reorderLevel ?? null,
      status: item.status || 'active',
      createdAt: now,
      updatedAt: now,
    };
    this.inventoryItems.push(newItem);
    return newItem;
  }

  async updateInventoryItem(id: number, item: UpdateInventoryItem): Promise<InventoryItem | undefined> {
    const index = this.inventoryItems.findIndex(i => i.id === id);
    if (index === -1) return undefined;
    this.inventoryItems[index] = {
      ...this.inventoryItems[index],
      ...item,
      updatedAt: new Date(),
    };
    return this.inventoryItems[index];
  }

  async deleteInventoryItem(id: number): Promise<boolean> {
    const index = this.inventoryItems.findIndex(i => i.id === id);
    if (index === -1) return false;
    this.inventoryItems.splice(index, 1);
    return true;
  }

  // Asset Operations
  async getAllAssets(): Promise<Asset[]> {
    return [...this.assets].sort((a, b) => 
      (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getAssetById(id: number): Promise<Asset | undefined> {
    return this.assets.find(asset => asset.id === id);
  }

  async getAssetByTag(assetTag: string): Promise<Asset | undefined> {
    return this.assets.find(asset => asset.assetTag === assetTag);
  }

  async createAsset(asset: InsertAsset): Promise<Asset> {
    const now = new Date();
    const newAsset: Asset = {
      id: this.nextAssetId++,
      ...asset,
      description: asset.description ?? null,
      supplier: asset.supplier ?? null,
      location: asset.location ?? null,
      department: asset.department ?? null,
      status: asset.status || 'active',
      condition: asset.condition || 'good',
      createdAt: now,
      updatedAt: now,
    };
    this.assets.push(newAsset);
    return newAsset;
  }

  async updateAsset(id: number, asset: UpdateAsset): Promise<Asset | undefined> {
    const index = this.assets.findIndex(a => a.id === id);
    if (index === -1) return undefined;
    this.assets[index] = {
      ...this.assets[index],
      ...asset,
      updatedAt: new Date(),
    };
    return this.assets[index];
  }

  async deleteAsset(id: number): Promise<boolean> {
    const index = this.assets.findIndex(a => a.id === id);
    if (index === -1) return false;
    this.assets.splice(index, 1);
    return true;
  }

  // Supplier Operations
  async getAllSuppliers(): Promise<Supplier[]> {
    return [...this.suppliers].sort((a, b) => 
      (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }

  async getSupplierById(id: number): Promise<Supplier | undefined> {
    return this.suppliers.find(s => s.id === id);
  }

  async createSupplier(supplier: InsertSupplier): Promise<Supplier> {
    const now = new Date();
    const newSupplier: Supplier = {
      id: this.nextSupplierId++,
      ...supplier,
      contactPerson: supplier.contactPerson ?? null,
      phone: supplier.phone ?? null,
      email: supplier.email ?? null,
      address: supplier.address ?? null,
      createdAt: now,
      updatedAt: now,
    };
    this.suppliers.push(newSupplier);
    return newSupplier;
  }

  async updateSupplier(id: number, updateData: UpdateSupplier): Promise<Supplier | undefined> {
    const index = this.suppliers.findIndex(s => s.id === id);
    if (index === -1) return undefined;
    this.suppliers[index] = {
      ...this.suppliers[index],
      ...updateData,
      updatedAt: new Date(),
    };
    return this.suppliers[index];
  }

  async deleteSupplier(id: number): Promise<boolean> {
    const index = this.suppliers.findIndex(s => s.id === id);
    if (index === -1) return false;
    this.suppliers.splice(index, 1);
    return true;
  }

  // Asset Movement Operations
  async getAllMovements(): Promise<AssetMovement[]> {
    return [...this.movements].sort((a, b) => 
      (b.requestDate?.getTime() || 0) - (a.requestDate?.getTime() || 0)
    );
  }

  async getMovementsByAssetId(assetId: number): Promise<AssetMovement[]> {
    return this.movements
      .filter(m => m.assetId === assetId)
      .sort((a, b) => (b.requestDate?.getTime() || 0) - (a.requestDate?.getTime() || 0));
  }

  async getMovementById(id: number): Promise<AssetMovement | undefined> {
    return this.movements.find(m => m.id === id);
  }

  async createMovement(movement: InsertMovement): Promise<AssetMovement> {
    const newMovement: AssetMovement = {
      id: this.nextMovementId++,
      ...movement,
      approvedBy: movement.approvedBy ?? null,
      expectedReturnDate: movement.expectedReturnDate ?? null,
      notes: movement.notes ?? null,
      status: movement.status || 'pending',
      requestDate: movement.requestDate || new Date(),
      approvalDate: null,
      returnDate: null,
    };
    this.movements.push(newMovement);
    return newMovement;
  }

  async updateMovement(id: number, updateData: UpdateMovement): Promise<AssetMovement | undefined> {
    const index = this.movements.findIndex(m => m.id === id);
    if (index === -1) return undefined;
    this.movements[index] = { ...this.movements[index], ...updateData };
    return this.movements[index];
  }

  async deleteMovement(id: number): Promise<boolean> {
    const index = this.movements.findIndex(m => m.id === id);
    if (index === -1) return false;
    this.movements.splice(index, 1);
    return true;
  }
}

export class DatabaseStorage implements IStorage {
  // User Operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async updateUser(id: number, userData: Partial<InsertUser>): Promise<User | undefined> {
    const [updatedUser] = await db.update(users)
      .set(userData)
      .where(eq(users.id, id))
      .returning();
    return updatedUser;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users);
  }

  // Inventory Operations
  async getAllInventoryItems(): Promise<InventoryItem[]> {
    return db.select().from(inventoryItems).orderBy(desc(inventoryItems.createdAt));
  }

  async getInventoryItemById(id: number): Promise<InventoryItem | undefined> {
    const [item] = await db.select().from(inventoryItems).where(eq(inventoryItems.id, id));
    return item;
  }

  async getInventoryItemBySku(sku: string): Promise<InventoryItem | undefined> {
    const [item] = await db.select().from(inventoryItems).where(eq(inventoryItems.sku, sku));
    return item;
  }

  async createInventoryItem(item: InsertInventoryItem): Promise<InventoryItem> {
    const now = new Date();
    const [newItem] = await db.insert(inventoryItems)
      .values({
        ...item,
        status: item.status || 'active',
        createdAt: now,
        updatedAt: now
      })
      .returning();
    return newItem;
  }

  async updateInventoryItem(id: number, item: UpdateInventoryItem): Promise<InventoryItem | undefined> {
    const [updatedItem] = await db.update(inventoryItems)
      .set({
        ...item,
        updatedAt: new Date()
      })
      .where(eq(inventoryItems.id, id))
      .returning();
    return updatedItem;
  }

  async deleteInventoryItem(id: number): Promise<boolean> {
    const result = await db.delete(inventoryItems).where(eq(inventoryItems.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Asset Operations
  async getAllAssets(): Promise<Asset[]> {
    return db.select().from(assets).orderBy(desc(assets.createdAt));
  }

  async getAssetById(id: number): Promise<Asset | undefined> {
    const [asset] = await db.select().from(assets).where(eq(assets.id, id));
    return asset;
  }

  async getAssetByTag(assetTag: string): Promise<Asset | undefined> {
    const [asset] = await db.select().from(assets).where(eq(assets.assetTag, assetTag));
    return asset;
  }

  async createAsset(asset: InsertAsset): Promise<Asset> {
    const now = new Date();
    const [newAsset] = await db.insert(assets)
      .values({
        ...asset,
        status: asset.status || 'active',
        createdAt: now,
        updatedAt: now
      })
      .returning();
    return newAsset;
  }

  async updateAsset(id: number, updateData: UpdateAsset): Promise<Asset | undefined> {
    const [updatedAsset] = await db.update(assets)
      .set({
        ...updateData,
        updatedAt: new Date()
      })
      .where(eq(assets.id, id))
      .returning();
    return updatedAsset;
  }

  async deleteAsset(id: number): Promise<boolean> {
    const result = await db.delete(assets).where(eq(assets.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Supplier Operations
  async getAllSuppliers(): Promise<Supplier[]> {
    return db.select().from(suppliers).orderBy(suppliers.name);
  }

  async getSupplierById(id: number): Promise<Supplier | undefined> {
    const [supplier] = await db.select().from(suppliers).where(eq(suppliers.id, id));
    return supplier;
  }

  async createSupplier(supplier: InsertSupplier): Promise<Supplier> {
    const now = new Date();
    const [newSupplier] = await db.insert(suppliers)
      .values({
        ...supplier,
        createdAt: now,
        updatedAt: now
      })
      .returning();
    return newSupplier;
  }

  async updateSupplier(id: number, updateData: UpdateSupplier): Promise<Supplier | undefined> {
    const [updatedSupplier] = await db.update(suppliers)
      .set({
        ...updateData,
        updatedAt: new Date()
      })
      .where(eq(suppliers.id, id))
      .returning();
    return updatedSupplier;
  }

  async deleteSupplier(id: number): Promise<boolean> {
    const result = await db.delete(suppliers).where(eq(suppliers.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Asset Movement Operations
  async getAllMovements(): Promise<AssetMovement[]> {
    return db.select().from(assetMovements).orderBy(desc(assetMovements.requestDate));
  }

  async getMovementsByAssetId(assetId: number): Promise<AssetMovement[]> {
    return db.select()
      .from(assetMovements)
      .where(eq(assetMovements.assetId, assetId))
      .orderBy(desc(assetMovements.requestDate));
  }

  async getMovementById(id: number): Promise<AssetMovement | undefined> {
    const [movement] = await db.select().from(assetMovements).where(eq(assetMovements.id, id));
    return movement;
  }

  async createMovement(movement: InsertMovement): Promise<AssetMovement> {
    const [newMovement] = await db.insert(assetMovements)
      .values({
        ...movement,
        status: movement.status || 'pending',
        requestDate: movement.requestDate || new Date(),
        approvalDate: null,
        returnDate: null
      })
      .returning();
    return newMovement;
  }

  async updateMovement(id: number, updateData: UpdateMovement): Promise<AssetMovement | undefined> {
    const [updatedMovement] = await db.update(assetMovements)
      .set(updateData)
      .where(eq(assetMovements.id, id))
      .returning();
    return updatedMovement;
  }

  async deleteMovement(id: number): Promise<boolean> {
    const result = await db.delete(assetMovements).where(eq(assetMovements.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }
}

// Use MemoryStorage temporarily until database connection is fixed
export const storage = new MemoryStorage();
//export const storage = new DatabaseStorage();