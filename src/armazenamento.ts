

import type { ItemCompra, ListaCompras } from "./item";


const CHAVE_LISTAS = "lista-de-compras:listas";


// Verifica se os dados correspondem a um produto
function ehItemCompra(valor: unknown): valor is ItemCompra {
 if (typeof valor !== "object" || valor === null) {
   return false;
 }


 const item = valor as Record<string, unknown>;


 return (
   typeof item.id === "string" &&
   typeof item.nome === "string" &&
   typeof item.quantidade === "number" &&
   Number.isInteger(item.quantidade) &&
   typeof item.precoUnitarioCentavos === "number" &&
   Number.isInteger(item.precoUnitarioCentavos)
 );
}


// Verifica se os dados correspondem a uma lista
function ehListaCompras(valor: unknown): valor is ListaCompras {
 if (typeof valor !== "object" || valor === null) {
   return false;
 }


 const lista = valor as Record<string, unknown>;


 return (
   typeof lista.id === "string" &&
   typeof lista.nome === "string" &&
   Array.isArray(lista.produtos) &&
   lista.produtos.every(ehItemCompra)
 );
}


// Carrega as listas salvas
export function carregarListas(): ListaCompras[] {
 try {
   const textoSalvo = localStorage.getItem(CHAVE_LISTAS);


   if (textoSalvo === null) {
     return [];
   }


   const dados: unknown = JSON.parse(textoSalvo);


   if (!Array.isArray(dados)) {
     return [];
   }


   return dados.filter(ehListaCompras);


 } catch {
   return [];
 }
}


// Salva as listas no armazenamento local
export function salvarListas(listas: ListaCompras[]): void {
 try {
   localStorage.setItem(
     CHAVE_LISTAS,
     JSON.stringify(listas)
   );


 } catch {
   // localStorage cheio ou bloqueado
 }
}
