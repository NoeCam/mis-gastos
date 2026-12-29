import { Component, input, output } from '@angular/core';
import { Articulos } from '../../../modelos/articulos';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-pendientes-de-compra',
  styleUrl: './pendientes-de-compra.css',
  templateUrl: './pendientes-de-compra.html',
})
export class PendientesDeCompra {
  pendientes = input.required<Articulos[]>();

  actualizarArticulosFaltantes = output<Articulos>();
  cantidadActualizada = output<Articulos>();

  marcarComoComprado(articulo: Articulos): void {
    this.actualizarArticulosFaltantes.emit(articulo);
  }

  // Propiedades de filtrado
  criterioSeleccionado: string = "";
  valorNombre: string = "";
  tipo: string = "";

  // Campo y sentido de ordenación
  campoOrden: string = 'nombre';
  ordenAscendente: boolean = true;

  // filtro
  get articulosFiltrados(): Articulos[] {
    return this.ordenar(this.pendientes().filter((articulo) => {
      if (this.criterioSeleccionado == 'nombre') {
        return articulo.nombre.toLocaleLowerCase().includes(this.valorNombre.trim().toLocaleLowerCase());
      }
      if (this.criterioSeleccionado == 'tipo') {
        return (!this.tipo || articulo.tipo == this.tipo);
      }

      return true;
    }));
  }

  // Sentido de ordenación
  ordenarPor(campo: string): void {
    if (this.campoOrden == campo) {
      this.ordenAscendente = !this.ordenAscendente;
    } else {
      this.campoOrden = campo;
      this.ordenAscendente = true;
    }
  }

  // Sentido de la flecha de ordenación
  flecha(campo: string): string {
    if (this.campoOrden != campo) {
      return '';
    } else {
      return this.ordenAscendente ? '↑' : '↓';
    }
  }

  // Ordenación
  ordenar(articulos: Articulos[]): Articulos[] {
    return articulos.sort((a,b) => {
      let resultado = 0;

      switch (this.campoOrden) {
        case "nombre":
          resultado = a.nombre.localeCompare(b.nombre, 'es');
          break;
        case "tipo":
          resultado = a.tipo.localeCompare(b.tipo, 'es');
          break;
      }

      return this.ordenAscendente ? resultado : -resultado;
    });
  }

  // Cambio en la cantidad de articulos
  cambiarCantidad(articulo: Articulos, cantidad: number): void {
    if (cantidad >= 1) {
      this.cantidadActualizada.emit({ ...articulo, cantidad });
    }
  }
}
