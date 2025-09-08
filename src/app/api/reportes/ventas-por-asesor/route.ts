import { NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';

//* Metodo para obtener las ventas por asesor
export async function GET() {
  const data = await conn.query(
    `SELECT cli_asesor, COUNT(*) as cantidad, SUM(inv_total) as total FROM sales WHERE deleted = 0 GROUP BY cli_asesor`
  );
  return res.json({ data });
}