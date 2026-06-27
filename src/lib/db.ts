import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '3306'),
  user: process.env.DATABASE_USER || 'findbabynames',
  password: process.env.DATABASE_PASSWORD || '',
  database: process.env.DATABASE_NAME || 'findbabynames',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
});

type QueryParams = (string | number | boolean | null | Date)[];

export async function query<T = mysql.RowDataPacket[]>(
  sql: string,
  params?: QueryParams
): Promise<T> {
  const [rows] = await pool.execute(sql, params);
  return rows as T;
}

export async function queryOne<T = mysql.RowDataPacket>(
  sql: string,
  params?: QueryParams
): Promise<T | null> {
  const rows = await query<T[]>(sql, params);
  return rows[0] ?? null;
}

export default pool;
