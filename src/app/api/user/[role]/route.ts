import { NextRequest, NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';
import { IUser } from "@/libs/interfaces";

//* Obtengo todos los usuarios por rol
export async function GET(request: NextRequest, { params }: { params: { role: string } }) {
    const { role } = params;
    try {
        const users: IUser[] = await conn.query('SELECT * FROM user WHERE role = ?', [role]);
        return res.json({ data: users, status: 200 });
    } catch (error: any) {
        return res.json({ message: `Ocurrió un error al ingresar`, error: error.message }, { status: 500 });
    } finally {
        conn.quit();
    }
}