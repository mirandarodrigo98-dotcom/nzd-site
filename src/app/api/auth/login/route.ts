import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/session";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, senha } = body;

    if (typeof email !== "string" || typeof senha !== "string" || !email || !senha) {
      return NextResponse.json({ erro: "E-mail e senha são obrigatórios." }, { status: 400 });
    }

    const usuario = await prisma.usuario.findUnique({
      where: { email: email.trim().toLowerCase() },
    });

    const senhaValida = usuario ? await bcrypt.compare(senha, usuario.senha) : false;

    if (!usuario || !senhaValida) {
      return NextResponse.json({ erro: "Credenciais inválidas." }, { status: 401 });
    }

    await createSession(usuario.id);

    return NextResponse.json({ sucesso: true });
  } catch (erro) {
    console.error("Erro no login:", erro);
    return NextResponse.json({ erro: "Erro interno no servidor." }, { status: 500 });
  }
}
