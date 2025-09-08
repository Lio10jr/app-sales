import { NextRequest, NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';
import { z } from 'zod';
import { ISales } from "@/libs/interfaces/sales";
import { StatusSales } from "@/libs/enums";

const salesPut = z.object({
    cli_id: z.string().optional(),
    cli_nombre: z.string().optional(),
    cli_fec_nac: z.coerce.date().nullable().optional(),
    cli_asesor: z.string().optional(),
    inv_code: z.string().max(12).optional(),
    inv_precio: z.number().optional(),
    inv_descuento: z.number().optional(),
    inv_desc_extra: z.number().optional(),
    inv_promo_desc: z.number().optional(),
    inv_total: z.number().optional(),
    venta_estado: z.enum(StatusSales).optional(),
    deleted: z.boolean().optional(),
    date: z.coerce.date().optional()
}).refine(data => Object.keys(data).length > 0, {
    message: "Al menos un campo debe ser proporcionado para actualizar"
});

//* Obtener una venta por ID
export async function GET(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        if (isNaN(Number(id))) {
            return res.json({ message: 'ID inválido' }, { status: 400 });
        }

        const sales: ISales[] = await conn.query(
            'SELECT * FROM sales WHERE id = ? AND deleted = 0', [id]);

        if (sales.length === 0) {
            return res.json({ message: 'Venta no encontrada' }, { status: 404 });
        }

        return res.json({ data: sales[0], status: 200 });
    } catch (error: any) {
        return res.json({
            message: 'Ocurrió un error al obtener la venta',
            error: error.message
        }, { status: 500 });
    } finally {
        conn.quit();
    }
}

//* Actualizar parcialmente una venta por ID
export async function PUT(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;
        const body = await req.json();

        if (isNaN(Number(id))) {
            return res.json({ message: 'ID inválido' }, { status: 400 });
        }
        const parseBody = salesPut.safeParse(body);
        if (!parseBody.success) {
            return res.json({ message: 'Campos incorrectos', error: parseBody.error.flatten() }, { status: 400 });
        }

        const sale: ISales[] = await conn.query('SELECT * FROM sales WHERE id = ? AND deleted = 0', [id]);

        if (sale.length === 0) {
            return res.json({ message: 'Venta no encontrada' }, { status: 404 });
        }

        await conn.query(`UPDATE sales SET ? WHERE id = ?`, [parseBody.data, id]);

        return res.json({ message: 'Venta actualizada correctamente' }, { status: 200 });
    } catch (error: any) {
        return res.json({
            message: 'Ocurrió un error al actualizar la venta',
            error: error.message
        }, { status: 500 });
    } finally {
        conn.quit();
    }
}

//* Eliminar una venta (soft delete)
export async function DELETE(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        if (isNaN(Number(id))) {
            return res.json({ message: 'ID inválido' }, { status: 400 });
        }

        const sale: ISales[] = await conn.query('SELECT * FROM sales WHERE id = ? AND deleted = 0', [id]);

        if (sale.length === 0) {
            return res.json({ message: 'Venta no encontrada' }, { status: 404 });
        }

        await conn.query('UPDATE sales SET deleted = 1 WHERE id = ?', [id]);

        return res.json({ message: 'Venta eliminada correctamente' }, { status: 200 });
    } catch (error: any) {
        return res.json({ message: 'Ocurrió un error al eliminar la venta', error: error.message }, { status: 500 });
    } finally {
        conn.quit();
    }
}