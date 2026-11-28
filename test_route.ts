import { sincronizarNoticias } from './src/lib/sincronizarNoticias';

sincronizarNoticias()
  .then((n) => console.log(`${n} novas notícias sincronizadas.`))
  .catch(console.error);
