import { Component } from '@angular/core';
import { Articulos } from '../../modelos/articulos';
import { ComprasResueltas } from './compras-resueltas/compras-resueltas';
import { PendientesDeCompra } from './pendientes-de-compra/pendientes-de-compra';

@Component({
  imports: [ComprasResueltas, PendientesDeCompra],
  selector: 'app-lista-de-compras',
  styleUrl: './lista-de-compras.css',
  templateUrl: './lista-de-compras.html',
})
export class ListaDeCompras {

  listaDeArticulosDelHogar: Articulos[] = [
    { id: 1, nombre: 'Arroz', tipo: 'Comida', hayEnCasa: true },
    { id: 2, nombre: 'Fideos', tipo: 'Comida', hayEnCasa: false },
    { id: 3, nombre: 'Queso para rallar', tipo: 'Comida', hayEnCasa: true },
    { id: 4, nombre: 'Tomates', tipo: 'Comida', hayEnCasa: false },
    { id: 5, nombre: 'Palta', tipo: 'Comida', hayEnCasa: true },
    { id: 6, nombre: 'Limpiador de madera', tipo: 'Limpieza', hayEnCasa: true },
    { id: 7, nombre: 'Lejía', tipo: 'Limpieza', hayEnCasa: true },
    { id: 8, nombre: 'Limpiador de pisos', tipo: 'Limpieza', hayEnCasa: false },
    { id: 9, nombre: 'KH7', tipo: 'Limpieza', hayEnCasa: false },
  ];

  pendienteDeCompra(): Articulos[] {
    return this.listaDeArticulosDelHogar.filter(listaDeArticulosDelHogar => !listaDeArticulosDelHogar.hayEnCasa);
  }

  compraResuelta(): Articulos[] {
    return this.listaDeArticulosDelHogar.filter(listaDeArticulosDelHogar => listaDeArticulosDelHogar.hayEnCasa);
  }

  actualizarCompraResuelta(articuloEnCesta: Articulos): void {
    this.listaDeArticulosDelHogar = this.listaDeArticulosDelHogar.map(listaDeArticulosDelHogar => {
      if(JSON.stringify(listaDeArticulosDelHogar) == JSON.stringify(articuloEnCesta)) {
        if (listaDeArticulosDelHogar.hayEnCasa) {
          return { ...listaDeArticulosDelHogar, hayEnCasa: false };
        } else {
          return { ...listaDeArticulosDelHogar, hayEnCasa: true };
        }
      } else {
        return listaDeArticulosDelHogar;
      }
    })
  }
}
