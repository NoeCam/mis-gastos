import { Component, input, output } from '@angular/core';
import { Articulos } from '../../../modelos/articulos';

@Component({
  imports: [],
  selector: 'app-compras-resueltas',
  styleUrl: './compras-resueltas.css',
  templateUrl: './compras-resueltas.html',
})
export class ComprasResueltas {
  resueltas = input.required<Articulos[]>();

  actualizarArticulosFaltantes = output<Articulos>();
  
  marcarComoFaltante(articulo: Articulos): void {
    this.actualizarArticulosFaltantes.emit(articulo);
  }
}
