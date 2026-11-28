import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Cria o usuário administrador inicial (só se ele ainda não existir).
// A senha vem da variável ADMIN_SENHA, nunca do código. Ex. (PowerShell):
//   $env:ADMIN_SENHA = 'sua-senha-forte'; npx.cmd tsx prisma/seed.ts
// Para trocar a senha de um usuário que já existe, use: npm.cmd run trocar-senha

async function main() {
  const email = 'rodrigo@nzdcontabilidade.com.br';
  const senhaPlana = process.env.ADMIN_SENHA;
  if (!senhaPlana || senhaPlana.length < 10) {
    throw new Error('Defina a variável ADMIN_SENHA com pelo menos 10 caracteres.');
  }

  // Por segurança, nunca salvamos a senha em texto limpo.
  // Criamos um "hash" criptografado da senha.
  const senhaHash = await bcrypt.hash(senhaPlana, 10);

  const usuario = await prisma.usuario.upsert({
    where: { email },
    update: {},
    create: {
      nome: 'Rodrigo Miranda',
      email,
      senha: senhaHash,
    },
  });

  console.log('✅ Usuário administrador pronto (se já existia, a senha não foi alterada).');
  console.log(`📧 E-mail: ${usuario.email}`);
}

main()
  .catch((e) => {
    console.error('❌ Erro ao criar usuário:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });