import { NextResponse } from 'next/server';

export function middleware(request) {
  const authToken = request.cookies.get('auth')?.value;
  

  const isAuthenticated = authToken === 'true';
  

  if (!isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/add-item/:path*',
};