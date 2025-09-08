import { NextRequest, NextResponse as res } from "next/server";
import { deleteSession, getSessionData } from "@/libs/session";

//* Metodo para obtener los datos de la sesion
export async function GET(req: NextRequest) {
  const user = await getSessionData(req);
  if (!user) {
    return res.json({ message: "No autenticado" }, { status: 401 });
  }
  return res.json({ user });
}

//* Metodo para cerrar sesion
export async function POST() {
  await deleteSession();
  return res.json({ message: "Session cerrada" });
}