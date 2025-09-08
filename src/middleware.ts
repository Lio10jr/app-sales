import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { cookies } from 'next/headers';

enum Role  {
    ADMIN = "admin",
    SUPERVISOR = "supervisor",
    ASESOR = "asesor",
}

const protectedRoutes = ['/panel']
const publicRoutes = ['/login', '/']

export default async function middleware(req: NextRequest) {
    // Verificacion de que tipo de ruta es
    const path = req.nextUrl.pathname
    const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route));
    const isPublicRoute = publicRoutes.includes(path)

    // Obtener la sesion de la cookie
    const session = cookies().get('session')?.value

    // Redirección para usuario no autenticado
    if (isProtectedRoute && !session) {
        return NextResponse.redirect(new URL('/login', req.nextUrl))
    }

    // Redirección para usuario autenticado
    if (
        isPublicRoute &&
        session &&
        !req.nextUrl.pathname.startsWith('/panel')
    ) {
        return NextResponse.redirect(new URL('/panel', req.nextUrl))
    }

    // Redirecciono a la ruta principal
    if (path === '/') return NextResponse.redirect(new URL('/login', req.nextUrl));
    
    return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
}