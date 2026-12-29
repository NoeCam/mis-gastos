import { Component, input } from '@angular/core';
import { MenuLateral } from '../../../modelos/menu-lateral';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-barra-lateral',
  styleUrl: './barra-lateral.css',
  templateUrl: './barra-lateral.html',
})
export class BarraLateral {
  // Según el menú superior seleccionado, es el menú lateral que se mostrará
  menusLateralQueSeMostraran = input<MenuLateral[]>();
}
