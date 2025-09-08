import { NextRequest, NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';

//* Metodo para obtener el totla de ventas en un rango de fechas
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const inicio = searchParams.get("inicio");
  const fin = searchParams.get("fin");
  if (!inicio || !fin) {
    return res.json({ message: "Fechas requeridas" }, { status: 400 });
  }
  const [rows] = await conn.query(
    `SELECT SUM(inv_total) as total FROM sales WHERE date BETWEEN ? AND ? AND deleted = 0
    AND venta_estado != 'Anulada'`,
    [inicio, fin]
  ) as any[];
  return res.json({ total: rows.total || 0 });
}