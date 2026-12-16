import { prisma } from "@/lib/prisma";

// Entrega o logo do cliente guardado no banco (ver enderecoLogo em lib/clientes)
export async function GET(_request: Request, { params }: { params: Promise<{ id: string; versao: string }> }) {
  const { id, versao } = await params;
  const cliente = await prisma.cliente.findUnique({
    where: { id },
    select: { logo: true, logo_tipo: true, logo_versao: true },
  });
  if (!cliente || String(cliente.logo_versao) !== versao) {
    return new Response("Logo não encontrado.", { status: 404 });
  }

  return new Response(new Uint8Array(cliente.logo), {
    headers: {
      "Content-Type": cliente.logo_tipo,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
