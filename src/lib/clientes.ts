// Endereço público do logo. A versão muda a cada troca de imagem, então o
// navegador pode guardar o arquivo para sempre sem mostrar um logo antigo.
export function enderecoLogo(id: string, versao: number) {
  return `/logos/${id}/${versao}`;
}
