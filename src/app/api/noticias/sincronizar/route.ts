import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { descreverResultado, sincronizarNoticias } from '@/lib/sincronizarNoticias';
import { getSession } from '@/lib/session';

// Autorizado se: chamada do Cron da Vercel (Authorization: Bearer CRON_SECRET)
// ou administrador logado (para um futuro botão "Sincronizar agora").
async function autorizado(request: Request): Promise<boolean> {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && request.headers.get('authorization') === `Bearer ${cronSecret}`) {
    return true;
  }
  return (await getSession()) !== null;
}

export async function GET(request: Request) {
  if (!(await autorizado(request))) {
    return NextResponse.json({ sucesso: false, erro: 'Não autorizado' }, { status: 401 });
  }

  try {
    const resultado = await sincronizarNoticias();
    // Atualiza as páginas guardadas prontas (início e notícias)
    revalidatePath('/', 'layout');
    return NextResponse.json({
      sucesso: true,
      ...resultado,
      mensagem: descreverResultado(resultado),
    });
  } catch (erro) {
    console.error('Erro geral ao sincronizar notícias:', erro);
    return NextResponse.json(
      { sucesso: false, erro: 'Falha ao sincronizar notícias' },
      { status: 500 }
    );
  }
}
