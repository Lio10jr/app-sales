import { NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';

//* Metodo para obtener las ventas por tipo (venta_estado)
export async function GET() {
  const data = await conn.query(
    `SELECT venta_estado, COUNT(*) as cantidad, SUM(inv_total) as total FROM sales WHERE deleted = 0 GROUP BY venta_estado`
  );
  return res.json({ data });
}