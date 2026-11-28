import { cache } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";

// Verificação completa (cookie + usuário existe no banco).
// O proxy faz só a checagem otimista do cookie; aqui confirmamos no banco.
export const requireAdmin = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  const usuario = await prisma.usuario.findUnique({
    where: { id: session.userId },
    select: { id: true, nome: true, email: true },
  });
  if (!usuario) redirect("/admin/login");

  return usuario;
});
