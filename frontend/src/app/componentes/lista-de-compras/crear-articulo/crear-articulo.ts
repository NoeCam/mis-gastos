import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Articulos } from '../../../modelos/articulos';

@Component({
  imports: [FormsModule],
  selector: 'app-crear-articulo',
  styleUrl: './crear-articulo.css',
  templateUrl: './crear-articulo.html',
})
export class CrearArticulo {
  crear = output<Omit<Articulos, 'id'>>();
  cancelar = output<void>();

  nombre: string = '';
  descripcion: string = '';
  tipo: string = 'Comida';
  super: string = 'Froiz';
  cantidad: number = 1;

  // Funcion que guarda el nuevo artículo
  guardarNuevoArticulo(): void {
    if (this.nombre) {
      let nuevo: Omit<Articulos, 'id'> = {
      nombre: this.nombre,
      descripcion: this.descripcion,
      cantidad: this.cantidad,
      tipo: this.tipo,
      super: this.super,
    };
    this.crear.emit(nuevo);
    }
  }

  // cancela el formulario
  cerrar(): void {
    this.cancelar.emit();
  }
}
