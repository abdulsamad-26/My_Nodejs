// import pg from "pg";
// import dotenv from "dotenv";

// dotenv.config();

// const { Pool } = pg;

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: {
//     rejectUnauthorized: false
//   }
// });

// export default pool;


import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Connect and initialize database tables
export const initializeDatabase = async () => {
  const client = await pool.connect();

  try {
    console.log("\n=================================");
    console.log("   DATABASE INITIALIZATION");
    console.log("=================================\n");

    // Check and create USERS table
    const usersCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'users'
      );
    `);

    if (usersCheck.rows[0].exists) {
      console.log("✅ Users table already exists");
    } else {
      await client.query(`
        CREATE TABLE users (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(150) UNIQUE NOT NULL,
          password TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          phone_no VARCHAR(20) NOT NULL
        );
      `);

      console.log("✅ Users table created successfully");
    }

    // Check and create PRODUCTS table
    const productsCheck = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'products'
      );
    `);

    if (productsCheck.rows[0].exists) {
      console.log("✅ Products table already exists");
    } else {
      await client.query(`
        CREATE TABLE products (
          id SERIAL PRIMARY KEY,
          user_id INTEGER NOT NULL
            REFERENCES users(id) ON DELETE CASCADE,

          product_number VARCHAR(100) UNIQUE NOT NULL,
          name VARCHAR(200) NOT NULL,
          description TEXT,
          price DECIMAL(10,2) NOT NULL,

          material VARCHAR(100),
          leather_type VARCHAR(100),
          jacket_style VARCHAR(100),
          color VARCHAR(100),

          sizes TEXT[],
          gender VARCHAR(50),

          image_url TEXT[],

          stock_quantity INTEGER DEFAULT 0,

          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log("✅ Products table created successfully");
    }

    console.log("\n=================================");
    console.log("   DATABASE READY");
    console.log("=================================\n");

  } catch (error) {
    console.error("❌ Database initialization failed:", error.message);
    throw error;

  } finally {
    client.release();
  }
};

export default pool;