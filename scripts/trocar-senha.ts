// Troca a senha de um usuário do painel admin.
// Uso: npm run trocar-senha
// A senha é digitada sem aparecer na tela e só o hash (bcrypt) vai para o banco.

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import readline from "node:readline";

const prisma = new PrismaClient();

// Uma única interface de leitura para todas as perguntas
// (criar uma nova a cada pergunta fazia o Windows "pular" a pergunta seguinte).
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let ocultar = false;
let textoAtual = "";
const rlInterno = rl as unknown as { _writeToOutput: (s: string) => void; line: string };
const escreverOriginal = rlInterno._writeToOutput.bind(rl);
rlInterno._writeToOutput = (s: string) => {
  if (!ocultar || s.includes("\n")) {
    escreverOriginal(s);
    return;
  }
  // Enquanto pede a senha, mostra um * para cada caractere digitado
  process.stdout.write("\r\x1b[K" + textoAtual + "*".repeat(rlInterno.line.length));
};

// Fila de linhas digitadas: nada se perde, mesmo se chegar antes da pergunta
const linhas: string[] = [];
let aguardando: ((linha: string) => void) | null = null;
let encerrado = false;
rl.on("line", (linha) => {
  if (aguardando) {
    const r = aguardando;
    aguardando = null;
    r(linha);
  } else {
    linhas.push(linha);
  }
});
rl.on("close", () => {
  encerrado = true;
  if (aguardando) aguardando("");
});

function perguntar(texto: string, oculto = false): Promise<string> {
  process.stdout.write(texto);
  textoAtual = texto;
  ocultar = oculto;
  return new Promise<string>((resolve) => {
    const fim = (linha: string) => {
      ocultar = false;
      resolve(linha.trim());
    };
    if (linhas.length) fim(linhas.shift()!);
    else if (encerrado) fim("");
    else aguardando = fim;
  });
}

async function main() {
  const usuarios = await prisma.usuario.findMany({ select: { email: true } });
  console.log("\nUsuários cadastrados:", usuarios.map((u) => u.email).join(", ") || "(nenhum)");

  const padrao = usuarios.length === 1 ? usuarios[0].email : "";
  const email = (await perguntar(`E-mail${padrao ? ` [${padrao}]` : ""}: `)).toLowerCase() || padrao;

  const usuario = await prisma.usuario.findUnique({ where: { email } });
  if (!usuario) {
    console.log("Usuário não encontrado. Nada foi alterado.");
    return;
  }

  const senha = await perguntar("Nova senha (mínimo 10 caracteres): ", true);
  if (senha.length < 10) {
    console.log("Senha muito curta. Nada foi alterado.");
    return;
  }

  const confirmacao = await perguntar("Repita a nova senha: ", true);
  if (senha !== confirmacao) {
    console.log("As senhas não conferem. Nada foi alterado.");
    return;
  }

  await prisma.usuario.update({
    where: { id: usuario.id },
    data: { senha: await bcrypt.hash(senha, 10) },
  });
  console.log(`\nSenha de ${email} alterada com sucesso!`);
}

main()
  .catch((e) => console.error("Erro:", e))
  .finally(() => {
    rl.close();
    return prisma.$disconnect();
  });
