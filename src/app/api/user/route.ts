import { NextRequest, NextResponse as res } from "next/server";
import { conn } from '@/libs/db/mysql';
import { IUser } from "@/libs/interfaces";
import { z } from 'zod';
import { createSession } from "@/libs/session";

const userSchemaPost = z.object({
    email: z.email(),
    username: z.string()
})

//* Obtengo todos los usuarios
export async function GET() {
    try {
        let users: IUser[] = await conn.query('SELECT * FROM user');
        await conn.end();
        return res.json({ data: users, status: 200 })
    } catch (error: any) {
        return res.json({ message: `Ocurrio un error al ingresar`, error: error.message }, { status: 500 });
    } finally {
        conn.quit();
    }
}

//* Login
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parseBody = userSchemaPost.safeParse(body);
        if (!parseBody.success) {
            return res.json(
                {
                    success: false,
                    message: 'Campos incorrectos',
                    error: parseBody.error.flatten()
                },
                { status: 400 }
            );
        }

        const { email, username } = parseBody.data;
        let user: IUser[] = await conn.query(`SELECT * FROM user WHERE email='${email}' and username='${username}'`);

        if (user.length === 0) {
            return res.json({ 
                success: false,
                message: `Este usuario ${username} no existe` 
            }, { status: 404 });
        }

        await createSession(user[0]);

        return res.json({ data: user[0], success: true }, { status: 200 });
    } catch (error: any) {
        return res.json({ message: `Ocurrio un error al ingresar`, error: error.message }, { status: 500 });
    } finally {
        conn.quit();
    }
}

export async function isAuthenticated(req: NextRequest) {

}