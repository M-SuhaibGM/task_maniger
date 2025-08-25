// lib/db.js
import mysql from 'mysql2/promise';

// Log environment variables (remove this in production)
console.log('DB Connection Details:', {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD ? '***' : 'undefined'
});

let pool;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectionLimit: 10,
    acquireTimeout: 60000,
    timeout: 60000,
    // Add reconnect options
    reconnect: true,
    // Enable debug for development
    debug: false
  });

  // Test connection
  const testConnection = await pool.getConnection();
  console.log('✅ Database connected successfully');
  testConnection.release();
} catch (error) {
  console.error('❌ Database connection failed:', error.message);
  // Don't throw here to allow the app to start
  // We'll handle connection errors in individual queries
}

export async function query({ query, values = [] }) {
  if (!pool) {
    throw new Error('Database pool not initialized. Check your connection settings.');
  }

  try {
    const [results] = await pool.execute(query, values);
    return results;
  } catch (error) {
    console.error('Database query error:', error.message);
    console.error('Query:', query);
    console.error('Values:', values);
    throw new Error(`Database error: ${error.message}`);
  }
}

export async function transaction(queries) {
  if (!pool) {
    throw new Error('Database pool not initialized. Check your connection settings.');
  }

  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    const results = [];
    for (const { query, values = [] } of queries) {
      const [result] = await connection.execute(query, values);
      results.push(result);
    }
    
    await connection.commit();
    return results;
  } catch (error) {
    await connection.rollback();
    console.error('Transaction error:', error.message);
    throw new Error(`Transaction failed: ${error.message}`);
  } finally {
    connection.release();
  }
}

export { pool };