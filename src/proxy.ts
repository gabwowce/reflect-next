import { NextRequest, NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";
import { updateSession } from "@/lib/supabase/middleware";

const intlMiddleware = createIntlMiddleware(routing);

const PROTECTED_SEGMENTS = ["/my-rituals", "/space"];

function isProtectedPath(pathname: string) {
  const withoutLocale = pathname.replace(/^\/(lt|en)(?=\/|$)/, "") || "/";
  return PROTECTED_SEGMENTS.some(
    (segment) => withoutLocale === segment || withoutLocale.startsWith(`${segment}/`)
  );
}

export async function proxy(request: NextRequest) {
  const { supabaseResponse, user } = await updateSession(request);

  // The Supabase OAuth callback lives outside the [locale] segment, so it must
  // never be locale-prefixed by next-intl (that would 404 it, e.g. /lt/auth/callback).
  if (request.nextUrl.pathname === "/auth/callback") {
    return supabaseResponse;
  }

  if (isProtectedPath(request.nextUrl.pathname) && !user) {
    const locale = request.nextUrl.pathname.match(/^\/(lt|en)(?=\/|$)/)?.[1] ?? routing.defaultLocale;
    return NextResponse.redirect(new URL(`/${locale}/auth`, request.url));
  }

  const intlResponse = intlMiddleware(request);

  // Carry the refreshed Supabase session cookies over onto whatever response next-intl produced.
  supabaseResponse.cookies.getAll().forEach((cookie) => {
    intlResponse.cookies.set(cookie);
  });

  return intlResponse;
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
