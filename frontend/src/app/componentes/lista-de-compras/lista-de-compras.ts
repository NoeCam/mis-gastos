import { ChangeDetectorRef, Component } from '@angular/core';
import { Articulos } from '../../modelos/articulos';
import { ComprasResueltas } from './compras-resueltas/compras-resueltas';
import { PendientesDeCompra } from './pendientes-de-compra/pendientes-de-compra';
import { HttpClient } from '@angular/common/http';
import { MenuLateral } from '../../modelos/menu-lateral';
import { BarraLateral } from '../menu/barra-lateral/barra-lateral';

@Component({
  imports: [ComprasResueltas, PendientesDeCompra, BarraLateral],
  selector: 'app-lista-de-compras',
  styleUrl: './lista-de-compras.css',
  templateUrl: './lista-de-compras.html',
})
export class ListaDeCompras {
  menuLateral: MenuLateral[] = [
    { id: 1, opcionMenu: 'Lista' },
    { id: 2, opcionMenu: 'Agregar' }
  ];

  listaDeArticulosDelHogar: Articulos[] = [];

  // Lee el JSON
  constructor(private clienteHTTP: HttpClient, private detectorCambios: ChangeDetectorRef) { }
  ngOnInit(): void {
    this.clienteHTTP.get<Omit<Articulos, 'id'>[]>('/data/listaDeArticulosDelHogar.json').subscribe({
      next: (datos) => {
        this.listaDeArticulosDelHogar = datos.map((lista, indice) => ({ ...lista, id: indice + 1 }));
        this.detectorCambios.markForCheck();
      }
    });
  }

  // Las próximas 3 funciones son los botones de carrito y papelera que cambian un artículo de una lista a la otra.
  pendienteDeCompra(): Articulos[] {
    return this.listaDeArticulosDelHogar.filter(listaDeArticulosDelHogar => !listaDeArticulosDelHogar.hayEnCasa);
  }

  compraResuelta(): Articulos[] {
    return this.listaDeArticulosDelHogar.filter(listaDeArticulosDelHogar => listaDeArticulosDelHogar.hayEnCasa);
  }

  actualizarCompraResuelta(articuloEnCesta: Articulos): void {
    this.listaDeArticulosDelHogar = this.listaDeArticulosDelHogar.map(lista => {
      if(lista.id == articuloEnCesta.id) {
        if (lista.hayEnCasa) {
          return { ...lista, hayEnCasa: false };
        } else {
          return { ...lista, hayEnCasa: true };
        }
      } else {
        return lista;
      }
    })
  }

  // Es para actualizar la cantidad de cada articulo que quiero comprar
  cambiarCantidad(artic: Articulos): void {
    this.listaDeArticulosDelHogar = this.listaDeArticulosDelHogar.map(lista =>
      lista.id === artic.id ? { ...lista, cantidad: artic.cantidad } : lista
    );
  }
}
