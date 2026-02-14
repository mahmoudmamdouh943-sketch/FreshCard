import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {

  let token = await getToken({ req: request })

  if (token) {
    //   return NextResponse.next()
    // }else{
    //   return NextResponse.redirect(new URL('/Login', request.url))

    if (request.nextUrl.pathname == "/Login" || request.nextUrl.pathname == "/Register") {
      return NextResponse.redirect(new URL('/', request.url))
    } else {
      return NextResponse.next()
    }
  } else {
    if (request.nextUrl.pathname == "/Cart" || request.nextUrl.pathname.includes("/Products/")) {
      return NextResponse.redirect(new URL('/Login', request.url))
    }
    else {
      return NextResponse.next()
    }



  }

}

export const config = {
  matcher: ['/Cart', "/Login", "/Register", '/Products/:path*'],
}

// 