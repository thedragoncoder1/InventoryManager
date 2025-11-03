
import { db } from './db';
import { sql } from 'drizzle-orm';

export async function runMigrations() {
  try {
    console.log('Running database migrations...');

    // Create units table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS units (
        id SERIAL PRIMARY KEY,
        unit_id TEXT NOT NULL UNIQUE,
        unit_name TEXT NOT NULL,
        address TEXT,
        contact_person TEXT,
        contact_email TEXT,
        contact_phone TEXT,
        unit_type TEXT NOT NULL DEFAULT 'department',
        parent_unit_id INTEGER,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create locations table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS locations (
        id SERIAL PRIMARY KEY,
        location_id TEXT NOT NULL UNIQUE,
        location_name TEXT NOT NULL,
        description TEXT,
        address TEXT,
        coordinates TEXT,
        location_type TEXT NOT NULL DEFAULT 'room',
        unit_id INTEGER REFERENCES units(id),
        parent_location_id INTEGER,
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create users table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        email TEXT,
        full_name TEXT,
        department TEXT,
        position TEXT,
        role TEXT NOT NULL DEFAULT 'visitor',
        permissions TEXT DEFAULT 'read',
        is_active BOOLEAN DEFAULT true,
        last_login TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create assets table with full KEW.PA compliance
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS assets (
        id SERIAL PRIMARY KEY,
        registration_number TEXT NOT NULL UNIQUE,
        national_code TEXT NOT NULL,
        asset_tag TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        description TEXT,
        category TEXT NOT NULL,
        sub_category TEXT,
        type TEXT NOT NULL,
        brand TEXT,
        model TEXT,
        origin TEXT,
        engine_type TEXT,
        chassis_number TEXT,
        vehicle_registration TEXT,
        warranty_period TEXT,
        original_price DECIMAL(12,2) NOT NULL,
        current_value DECIMAL(12,2),
        acquisition_method TEXT NOT NULL,
        acquisition_date DATE NOT NULL,
        received_date DATE NOT NULL,
        purchase_order_number TEXT,
        delivery_order_number TEXT,
        supplier_name TEXT,
        supplier_address TEXT,
        unit_id INTEGER REFERENCES units(id),
        location_id INTEGER REFERENCES locations(id),
        location TEXT,
        department TEXT,
        division TEXT,
        qr_code TEXT UNIQUE,
        barcode TEXT,
        status TEXT NOT NULL DEFAULT 'active',
        condition TEXT DEFAULT 'good',
        asset_type TEXT NOT NULL DEFAULT 'capital',
        last_inspection_date DATE,
        next_inspection_date DATE,
        maintenance_schedule TEXT,
        specifications TEXT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create inventory items table with KEW.PS compliance
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS inventory_items (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        sku TEXT NOT NULL UNIQUE,
        description TEXT,
        category TEXT NOT NULL,
        sub_category TEXT,
        unit_id INTEGER REFERENCES units(id),
        location_id INTEGER REFERENCES locations(id),
        store_type TEXT DEFAULT 'central',
        qr_code TEXT UNIQUE,
        barcode TEXT,
        price DECIMAL(10,2) NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 0,
        minimum_level INTEGER DEFAULT 5,
        reorder_level INTEGER DEFAULT 10,
        maximum_level INTEGER DEFAULT 100,
        unit_of_measure TEXT NOT NULL DEFAULT 'unit',
        stock_group TEXT,
        expiry_date DATE,
        supplier_code TEXT,
        status TEXT NOT NULL DEFAULT 'active',
        last_count_date DATE,
        next_count_date DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create suppliers table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS suppliers (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        contact_person TEXT,
        phone TEXT,
        email TEXT,
        address TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insert default admin user
    await db.execute(sql`
      INSERT INTO users (username, password, full_name, role, permissions)
      VALUES ('admin', 'admin123', 'System Administrator', 'admin', 'full')
      ON CONFLICT (username) DO NOTHING
    `);

    // Insert sample data
    await insertSampleData();

    console.log('Database migrations completed successfully!');
    return true;
  } catch (error) {
    console.error('Migration error:', error);
    return false;
  }
}

async function insertSampleData() {
  // Insert sample unit
  await db.execute(sql`
    INSERT INTO units (unit_id, unit_name, address, unit_type)
    VALUES ('MAIN-001', 'Main Administrative Unit', 'Government Complex, Putrajaya', 'department')
    ON CONFLICT (unit_id) DO NOTHING
  `);

  // Insert sample location
  await db.execute(sql`
    INSERT INTO locations (location_id, location_name, address, location_type, unit_id)
    VALUES ('LOC-001', 'Main Office Floor 3', 'Government Complex, Floor 3', 'office', 1)
    ON CONFLICT (location_id) DO NOTHING
  `);

  console.log('Sample data inserted successfully!');
}
