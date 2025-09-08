import { NextRequest, NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';
import { z } from 'zod';
import { ISales } from "@/libs/interfaces/sales";
import { getSessionData } from "@/libs/session";

const salesPost = z.object({
    cli_id: z.string(),
    cli_nombre: z.string(),
    cli_fec_nac: z.coerce.date().nullable(),
    inv_code: z.string().max(12),
    inv_precio: z.number(),
    inv_descuento: z.number().default(0),
    inv_desc_extra: z.number().default(0),
    inv_promo_desc: z.number().default(0),
    inv_total: z.number(),
    venta_estado: z.enum(['Ingresada', 'Aprobada', 'Rechazada']).default('Ingresada'),
    deleted: z.boolean().default(false),
    date: z.coerce.date(),
});

//* Obtener todas las ventas
export async function GET() {
    try {
        let sales: ISales[] = await conn.query('SELECT * FROM sales WHERE deleted = 0');
        return res.json({ data: sales, status: 200 });
    } catch (error: any) {
        return res.json({
            message: 'Ocurrió un error al obtener todas las ventas',
            error: error.message
        }, { status: 500 });
    } finally {
        conn.quit();
    }
}

//* Crear una nueva venta
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parseBody = salesPost.safeParse(body);
        if (!parseBody.success) {
            return res.json(
                {
                    message: 'Campos incorrectos',
                    error: parseBody.error.flatten()
                },
                { status: 400 }
            );
        }

        const { cli_id, cli_nombre, cli_fec_nac, inv_code, inv_precio, inv_descuento, inv_desc_extra, inv_promo_desc, inv_total, venta_estado, deleted, date } = parseBody.data;

        const asesor = await getSessionData(req);

        if (!asesor || asesor && asesor.role !== "asesor") {
            return res.json(
                {
                    message: 'No tienes permiso para realizar esta acción.',
                },
                { status: 401 }
            );
        }
        await conn.query(
            `INSERT INTO sales (cli_id, cli_nombre, cli_fec_nac, cli_asesor, inv_code, inv_precio, inv_descuento, inv_desc_extra, inv_promo_desc, inv_total, venta_estado, deleted, date) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [cli_id, cli_nombre, cli_fec_nac, asesor.name, inv_code, inv_precio, inv_descuento, inv_desc_extra, inv_promo_desc, inv_total, venta_estado, deleted, date]
        );

        return res.json({ message: 'Venta creada correctamente' }, { status: 201 });
    } catch (error: any) {
        return res.json({ message: 'Ocurrió un error al crear la venta', error: error.message }, { status: 500 });
    } finally {
        conn.quit();
    }
}