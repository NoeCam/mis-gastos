import { Component, input, output } from '@angular/core';
import { MenuLateral } from '../../../modelos/menu-lateral';

@Component({
  imports: [],
  selector: 'app-barra-lateral',
  styleUrl: './barra-lateral.css',
  templateUrl: './barra-lateral.html',
})
export class BarraLateral {
  // Según el menú superior seleccionado, es el menú lateral que se mostrará
  menusLateralQueSeMostraran = input<MenuLateral[]>();

  // Esto es para que me muestre el contenido correspondiente al presionar un botón de la barra lateral
  opcionSeleccionada = output<MenuLateral>();
  seleccionar(menu: MenuLateral) {
    this.opcionSeleccionada.emit(menu);
  }
}
