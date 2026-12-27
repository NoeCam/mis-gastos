import { ChangeDetectorRef, Component } from '@angular/core';
import { Articulos } from '../../modelos/articulos';
import { ComprasResueltas } from './compras-resueltas/compras-resueltas';
import { PendientesDeCompra } from './pendientes-de-compra/pendientes-de-compra';
import { HttpClient } from '@angular/common/http';

@Component({
  imports: [ComprasResueltas, PendientesDeCompra],
  selector: 'app-lista-de-compras',
  styleUrl: './lista-de-compras.css',
  templateUrl: './lista-de-compras.html',
})
export class ListaDeCompras {

  listaDeArticulosDelHogar: Articulos[] = [];

  constructor(private clienteHTTP: HttpClient, private detectorCambios: ChangeDetectorRef) { }
  ngOnInit(): void {
    this.clienteHTTP.get<Omit<Articulos, 'id'>[]>('/data/listaDeArticulosDelHogar.json').subscribe({
      next: (datos) => {
        this.listaDeArticulosDelHogar = datos.map((lista, indice) => ({ ...lista, id: indice + 1 }));
        this.detectorCambios.markForCheck();
      }
    });
  }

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
