import { Component, input, output } from '@angular/core';
import { Articulos } from '../../../modelos/articulos';

@Component({
  imports: [],
  selector: 'app-pendientes-de-compra',
  styleUrl: './pendientes-de-compra.css',
  templateUrl: './pendientes-de-compra.html',
})
export class PendientesDeCompra {
  pendientes = input.required<Articulos[]>();

  actualizarArticulosFaltantes = output<Articulos>();

  marcarComoComprado(articulo: Articulos): void {
    this.actualizarArticulosFaltantes.emit(articulo);
  }
}
