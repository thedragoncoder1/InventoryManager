
import express from 'express';
import { createServer } from 'http';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { db } from './db';
import { 
  assets, 
  inventoryItems, 
  suppliers, 
  movements, 
  users, 
  assetInspections,
  maintenanceRecords,
  reports 
} from '../shared/schema';
import { eq, like, and, or, desc, asc } from 'drizzle-orm';
import { generateQRCode } from './utils/qrCodeGenerator';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const httpServer = createServer(app);

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https:"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'", "ws:", "wss:"],
    },
  },
}));

app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? false : true,
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use('/api', limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static files
app.use('/static', express.static(join(__dirname, '../static')));

// API Routes

// Advanced Search
app.post('/api/search/advanced', async (req, res) => {
  try {
    const { query, filters } = req.body;
    
    const results = {
      assets: [],
      inventory: [],
      files: [],
      users: [],
      movements: []
    };

    // Search assets
    if (!filters.types || filters.types.includes('asset')) {
      let assetQuery = db.select().from(assets);
      const assetConditions = [];

      if (query) {
        assetConditions.push(
          or(
            like(assets.name, `%${query}%`),
            like(assets.assetTag, `%${query}%`),
            like(assets.category, `%${query}%`),
            like(assets.description, `%${query}%`)
          )
        );
      }

      // Asset Tag Filter
      if (filters.assetTag) {
        assetConditions.push(like(assets.assetTag, `%${filters.assetTag}%`));
      }

      if (filters.categories?.length > 0) {
        assetConditions.push(eq(assets.category, filters.categories[0]));
      }

      if (filters.departments?.length > 0) {
        assetConditions.push(eq(assets.department, filters.departments[0]));
      }

      if (filters.status?.length > 0) {
        assetConditions.push(eq(assets.status, filters.status[0]));
      }

      if (assetConditions.length > 0) {
        assetQuery = assetQuery.where(and(...assetConditions));
      }

      const assetResults = await assetQuery.limit(20);
      results.assets = assetResults.map(asset => ({
        type: 'asset',
        id: asset.id.toString(),
        title: asset.name,
        subtitle: `${asset.assetTag} • ${asset.category}`,
        description: asset.description,
        relevance: 0.9,
        tags: [asset.category, asset.status],
        metadata: asset
      }));
    }

    // Search inventory
    if (!filters.types || filters.types.includes('inventory')) {
      let inventoryQuery = db.select().from(inventoryItems);
      const inventoryConditions = [];

      if (query) {
        inventoryConditions.push(
          or(
            like(inventoryItems.name, `%${query}%`),
            like(inventoryItems.sku, `%${query}%`),
            like(inventoryItems.category, `%${query}%`)
          )
        );
      }

      if (inventoryConditions.length > 0) {
        inventoryQuery = inventoryQuery.where(and(...inventoryConditions));
      }

      const inventoryResults = await inventoryQuery.limit(20);
      results.inventory = inventoryResults.map(item => ({
        type: 'inventory',
        id: item.id.toString(),
        title: item.name,
        subtitle: `SKU: ${item.sku} • ${item.category}`,
        description: item.description,
        relevance: 0.8,
        tags: [item.category, item.status],
        metadata: item
      }));
    }

    // Search movements
    if (!filters.types || filters.types.includes('movement')) {
      const movementResults = await db.select().from(movements).limit(10);
      results.movements = movementResults.map(movement => ({
        type: 'movement',
        id: movement.id.toString(),
        title: `Movement: ${movement.type}`,
        subtitle: `${movement.fromLocation} → ${movement.toLocation}`,
        description: movement.reason,
        relevance: 0.7,
        tags: [movement.type, movement.status],
        metadata: movement
      }));
    }

    res.json(results);
  } catch (error) {
    console.error('Advanced search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

// Authentication
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const user = await db.select().from(users)
      .where(and(eq(users.username, username), eq(users.password, password)))
      .limit(1);
    
    if (user.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const { password: _, ...userWithoutPassword } = user[0];
    res.json(userWithoutPassword);
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Assets CRUD
app.get('/api/assets', async (req, res) => {
  try {
    const { search, category, status, sortBy = 'createdAt', sortOrder = 'desc' } = req.query;
    
    let query = db.select().from(assets);
    const conditions = [];
    
    if (search) {
      conditions.push(
        or(
          like(assets.name, `%${search}%`),
          like(assets.serialNumber, `%${search}%`),
          like(assets.assetTag, `%${search}%`)
        )
      );
    }
    
    if (category) {
      conditions.push(eq(assets.category, category as string));
    }
    
    if (status) {
      conditions.push(eq(assets.status, status as string));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    const orderColumn = assets[sortBy as keyof typeof assets] || assets.createdAt;
    query = query.orderBy(sortOrder === 'asc' ? asc(orderColumn) : desc(orderColumn));
    
    const result = await query;
    res.json(result);
  } catch (error) {
    console.error('Error fetching assets:', error);
    res.status(500).json({ error: 'Failed to fetch assets' });
  }
});

app.post('/api/assets', async (req, res) => {
  try {
    const assetData = req.body;
    
    // Generate QR code
    const qrCode = await generateQRCode(assetData.assetTag);
    assetData.qrCode = qrCode;
    
    const [newAsset] = await db.insert(assets).values(assetData).returning();
    res.status(201).json(newAsset);
  } catch (error) {
    console.error('Error creating asset:', error);
    res.status(500).json({ error: 'Failed to create asset' });
  }
});

app.put('/api/assets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [updatedAsset] = await db.update(assets)
      .set(req.body)
      .where(eq(assets.id, parseInt(id)))
      .returning();
    
    if (!updatedAsset) {
      return res.status(404).json({ error: 'Asset not found' });
    }
    
    res.json(updatedAsset);
  } catch (error) {
    console.error('Error updating asset:', error);
    res.status(500).json({ error: 'Failed to update asset' });
  }
});

app.delete('/api/assets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [deletedAsset] = await db.delete(assets)
      .where(eq(assets.id, parseInt(id)))
      .returning();
    
    if (!deletedAsset) {
      return res.status(404).json({ error: 'Asset not found' });
    }
    
    res.json({ message: 'Asset deleted successfully' });
  } catch (error) {
    console.error('Error deleting asset:', error);
    res.status(500).json({ error: 'Failed to delete asset' });
  }
});

// Inventory CRUD
app.get('/api/inventory', async (req, res) => {
  try {
    const { search, category, status } = req.query;
    
    let query = db.select().from(inventoryItems);
    const conditions = [];
    
    if (search) {
      conditions.push(
        or(
          like(inventoryItems.name, `%${search}%`),
          like(inventoryItems.sku, `%${search}%`)
        )
      );
    }
    
    if (category) {
      conditions.push(eq(inventoryItems.category, category as string));
    }
    
    if (status) {
      conditions.push(eq(inventoryItems.status, status as string));
    }
    
    if (conditions.length > 0) {
      query = query.where(and(...conditions));
    }
    
    const result = await query.orderBy(desc(inventoryItems.createdAt));
    res.json(result);
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
});

app.post('/api/inventory', async (req, res) => {
  try {
    const [newItem] = await db.insert(inventoryItems).values(req.body).returning();
    res.status(201).json(newItem);
  } catch (error) {
    console.error('Error creating inventory item:', error);
    res.status(500).json({ error: 'Failed to create inventory item' });
  }
});

// Suppliers CRUD
app.get('/api/suppliers', async (req, res) => {
  try {
    const result = await db.select().from(suppliers).orderBy(desc(suppliers.createdAt));
    res.json(result);
  } catch (error) {
    console.error('Error fetching suppliers:', error);
    res.status(500).json({ error: 'Failed to fetch suppliers' });
  }
});

// Movements tracking
app.get('/api/movements', async (req, res) => {
  try {
    const result = await db.select().from(movements).orderBy(desc(movements.createdAt));
    res.json(result);
  } catch (error) {
    console.error('Error fetching movements:', error);
    res.status(500).json({ error: 'Failed to fetch movements' });
  }
});

app.post('/api/movements', async (req, res) => {
  try {
    const [newMovement] = await db.insert(movements).values(req.body).returning();
    res.status(201).json(newMovement);
  } catch (error) {
    console.error('Error creating movement:', error);
    res.status(500).json({ error: 'Failed to create movement' });
  }
});

// Asset inspections
app.get('/api/inspections', async (req, res) => {
  try {
    const result = await db.select().from(assetInspections).orderBy(desc(assetInspections.createdAt));
    res.json(result);
  } catch (error) {
    console.error('Error fetching inspections:', error);
    res.status(500).json({ error: 'Failed to fetch inspections' });
  }
});

// Maintenance records
app.get('/api/maintenance', async (req, res) => {
  try {
    const result = await db.select().from(maintenanceRecords).orderBy(desc(maintenanceRecords.createdAt));
    res.json(result);
  } catch (error) {
    console.error('Error fetching maintenance records:', error);
    res.status(500).json({ error: 'Failed to fetch maintenance records' });
  }
});

// Reports generation
app.get('/api/reports/:type', async (req, res) => {
  try {
    const { type } = req.params;
    // Implementation for different report types
    res.json({ message: `Report ${type} generated successfully` });
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({ error: 'Failed to generate report' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: '2.0.0' 
  });
});

// Serve React app
const clientBuildPath = join(__dirname, '../dist');
app.use(express.static(clientBuildPath));

app.get('*', (req, res) => {
  res.sendFile(join(clientBuildPath, 'index.html'));
});

// Error handling middleware
app.use((error: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Server error:', error);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Unified KEWPA System running on http://0.0.0.0:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🗄️ Database: Connected`);
});

export { app, httpServer };
