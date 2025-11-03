
import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from '../schema';

// Use environment variable for database URL with better fallback
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('❌ DATABASE_URL environment variable is not set');
  console.log('💡 Please set up your PostgreSQL database in the Replit Secrets');
  console.log('📝 The system will attempt to continue with limited functionality');
}

// Create Neon HTTP client with error handling
let sql;
try {
  sql = neon(databaseUrl || 'postgresql://user:password@localhost:5432/kewpa_system');
} catch (error) {
  console.error('Failed to create database connection:', error);
  throw error;
}

// Create Drizzle instance
export const db = drizzle(sql, { schema });

// Export connection for health checks
export const testConnection = async () => {
  try {
    const result = await sql`SELECT 1 as test`;
    return result.length > 0;
  } catch (error) {
    console.error('Database connection test failed:', error);
    return false;
  }
};

// Database initialization
export const initializeDatabase = async () => {
  try {
    console.log('🗄️  Testing database connection...');
    const isConnected = await testConnection();
    
    if (isConnected) {
      console.log('✅ Database connection successful');
      return true;
    } else {
      console.error('❌ Database connection failed');
      return false;
    }
  } catch (error) {
    console.error('Database initialization error:', error);
    return false;
  }
};
