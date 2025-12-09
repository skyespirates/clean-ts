import { createPool } from "mysql2/promise";
import type { Pool, PoolConnection } from "mysql2/promise";

export class DB {
  pool: Pool;
  constructor() {
    this.pool = createPool({
      user: "root",
      password: "secret",
      database: "mydb",
    });

    this.pool
      .getConnection()
      .then(async (conn) => {
        await conn.ping();
        conn.release();
        console.log("Connected to database");
      })
      .catch((error) => {
        console.error("Database connection failed:", error);
        process.exit(1); // optional
      });
  }

  async getConn(): Promise<PoolConnection> {
    const conn = await this.pool.getConnection();
    return conn;
  }
}
