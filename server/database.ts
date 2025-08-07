import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { users } from '@shared/schema';

// Database connection
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.warn('DATABASE_URL not set, using in-memory storage');
}

// Create postgres client
const client = postgres(connectionString || 'dummy://', {
  max: 1,
  idle_timeout: 20,
  connect_timeout: 10,
});

// Create drizzle instance
export const db = drizzle(client, { schema: { users } });

// Database health check
export async function checkDatabaseHealth() {
  try {
    if (!connectionString) {
      return { status: 'warning', message: 'Using in-memory storage' };
    }
    
    await client`SELECT 1`;
    return { status: 'healthy', message: 'Database connection successful' };
  } catch (error) {
    console.error('Database health check failed:', error);
    return { status: 'error', message: 'Database connection failed' };
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('Shutting down database connection...');
  await client.end();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('Shutting down database connection...');
  await client.end();
  process.exit(0);
}); 