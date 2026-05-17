import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
  connectionString: config.connectionString,
});

export const initDB = async () => {
  try {
    //Users table
    await pool.query(
      `
        CREATE TABLE IF NOT EXISTS users(

        id TEXT PRIMARY KEY,

        name VARCHAR(30) NOT NULL,

        email VARCHAR(100) UNIQUE NOT NULL,

        password TEXT NOT NULL,

        phone VARCHAR(11) NOT NULL,

        role VARCHAR(20) NOT NULL 
        CHECK(role IN ('admin', 'customer')),

        created_at TIMESTAMP DEFAULT NOW(),

        updated_at TIMESTAMP DEFAULT NOW()
        )
        `,
    );
    console.log("Users table ready ✅");
    //Vehicle table
    await pool.query(
      `
      CREATE TABLE IF NOT EXISTS vehicles(

        id TEXT PRIMARY KEY,

        vehicle_name VARCHAR(30) NOT NULL,

        type VARCHAR(30) 
        CHECK(type IN ('car','bike','van','SUV')),

        registration_number TEXT UNIQUE NOT NULL,

        daily_rent_price INT NOT NULL 
        CHECK(daily_rent_price>0),

        availability_status VARCHAR(20) 
        CHECK(availability_status IN ('available', 'booked')),

        created_at TIMESTAMP DEFAULT NOW(),

        updated_at TIMESTAMP DEFAULT NOW()
        )
    `,
    );
    console.log("Vehicles table ready ✅");

    //Bookings Table
    await pool.query(
      `
        CREATE TABLE IF NOT EXISTS bookings(

        id TEXT PRIMARY KEY,

        customer_id TEXT 
        REFERENCES users(id),

        vehicle_id TEXT 
        REFERENCES vehicles(id),

        rent_start_date TIMESTAMP NOT NULL 
        DEFAULT NOW(),

        rent_end_date TIMESTAMP NOT NULL 
        DEFAULT NOW(),
        

        total_price INT NOT NULL 
        CHECK(total_price>0),

        status VARCHAR(20) NOT NULL 
        CHECK(status IN ('active', 'cancelled', 'returned')),

        CHECK(rent_end_date>rent_start_date),

        created_at TIMESTAMP DEFAULT NOW(),

        updated_at TIMESTAMP DEFAULT NOW()

        )
        `,
    );
    console.log("Bookings table ready ✅");
  } catch (error) {
    console.error("DB INIT ERROR:", error);
    process.exit(1);
  }
};
