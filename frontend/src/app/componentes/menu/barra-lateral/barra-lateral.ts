import { Component, input } from '@angular/core';
import { MenuLateral } from '../../../modelos/menu-lateral';

@Component({
  imports: [],
  selector: 'app-barra-lateral',
  styleUrl: './barra-lateral.css',
  templateUrl: './barra-lateral.html',
})
export class BarraLateral {
  menusLateralQueSeMostraran = input<MenuLateral[]>();
}
