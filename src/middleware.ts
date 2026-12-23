import { NextRequest, NextResponse} from 'next/server'
import { getCookieServer } from '@/lib/cookieServer'
import { api } from "@/services/api"

export async function middleware(req: NextRequest) {

    const origin = req.headers.get('origin');
    const res = NextResponse.next();

    const { pathname } = req.nextUrl;

    if (pathname.startsWith("/next") || pathname === "/") {
        return res;
    }

    const token = await getCookieServer();
   
    if (pathname.startsWith("/signed")) {
        if (!token) {
            return NextResponse.redirect(new URL("/", req.url))
        }

        const isValid = await validateToken(token);
        if (!isValid) {
            return NextResponse.redirect(new URL("/", req.url))   
        }
    }

    return res;
    
}


async function validateToken(token: string) {
    if (!token) return false;
    try {
        await api.get("/me", { headers: { Authorization: `Bearer ${token}` }})
        return true;
        
    }catch(err) {
        console.log (err);
        return false;

    }
}