import { NextResponse, type NextRequest } from "next/server";
import { decrypt, SESSION_COOKIE } from "@/lib/session";

// Checagem otimista: só valida a assinatura do cookie, sem consultar o banco.
// A verificação completa acontece em requireAdmin() no layout/páginas do painel.
export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // A tela de login fica sempre acessível. (Não redirecionamos login -> /admin
  // quando há cookie, para evitar loop caso o usuário tenha sido removido do banco.)
  if (pathname === "/admin/login") return NextResponse.next();

  const session = await decrypt(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    return NextResponse.redirect(new URL("/admin/login", request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
