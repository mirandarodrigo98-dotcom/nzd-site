// Roda no navegador, antes do envio: recorta as sobras em volta do logo e reduz
// a imagem. Assim qualquer arquivo serve e todos os logos ficam de tamanho parecido.

const LARGURA_MAXIMA = 640;
const ALTURA_MAXIMA = 320;
const TAMANHO_DE_TRABALHO = 1600;

function carregar(arquivo: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const endereco = URL.createObjectURL(arquivo);
    const imagem = new window.Image();
    imagem.onload = () => {
      URL.revokeObjectURL(endereco);
      resolve(imagem);
    };
    imagem.onerror = () => {
      URL.revokeObjectURL(endereco);
      reject(new Error("imagem inválida"));
    };
    imagem.src = endereco;
  });
}

function novaTela(largura: number, altura: number) {
  const tela = document.createElement("canvas");
  tela.width = Math.max(1, Math.round(largura));
  tela.height = Math.max(1, Math.round(altura));
  const ctx = tela.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("canvas indisponível");
  ctx.imageSmoothingQuality = "high";
  return { tela, ctx };
}

// Área realmente desenhada, ignorando bordas transparentes ou brancas
function areaDesenhada(ctx: CanvasRenderingContext2D, largura: number, altura: number) {
  const { data } = ctx.getImageData(0, 0, largura, altura);
  let x0 = largura, y0 = altura, x1 = -1, y1 = -1;
  for (let y = 0; y < altura; y++) {
    for (let x = 0; x < largura; x++) {
      const i = (y * largura + x) * 4;
      const vazio = data[i + 3] < 12 || (data[i] > 246 && data[i + 1] > 246 && data[i + 2] > 246);
      if (vazio) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  return x1 < 0 ? null : { x: x0, y: y0, largura: x1 - x0 + 1, altura: y1 - y0 + 1 };
}

export async function prepararLogo(arquivo: File): Promise<Blob> {
  const imagem = await carregar(arquivo);
  if (!imagem.naturalWidth || !imagem.naturalHeight) throw new Error("imagem sem tamanho");

  // SVG pode ser ampliado sem perder qualidade; foto/PNG só é reduzido
  const ajuste = TAMANHO_DE_TRABALHO / Math.max(imagem.naturalWidth, imagem.naturalHeight);
  const escala = arquivo.type === "image/svg+xml" ? ajuste : Math.min(1, ajuste);
  const original = novaTela(imagem.naturalWidth * escala, imagem.naturalHeight * escala);
  original.ctx.drawImage(imagem, 0, 0, original.tela.width, original.tela.height);

  const area = areaDesenhada(original.ctx, original.tela.width, original.tela.height);
  // Tudo branco ou transparente: o logo não apareceria no fundo branco do site
  if (!area) throw new Error("LOGO_BRANCO");

  const reducao = Math.min(1, LARGURA_MAXIMA / area.largura, ALTURA_MAXIMA / area.altura);
  const final = novaTela(area.largura * reducao, area.altura * reducao);
  final.ctx.drawImage(
    original.tela,
    area.x, area.y, area.largura, area.altura,
    0, 0, final.tela.width, final.tela.height,
  );

  return new Promise((resolve, reject) =>
    // Navegador que não gera WebP devolve PNG, que o servidor também aceita
    final.tela.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("falha ao converter"))), "image/webp", 0.92),
  );
}
