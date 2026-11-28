import { descreverResultado, sincronizarNoticias } from '../src/lib/sincronizarNoticias';

sincronizarNoticias()
  .then((r) => console.log(descreverResultado(r)))
  .catch(console.error);
