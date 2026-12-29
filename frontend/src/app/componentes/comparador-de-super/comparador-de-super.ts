import { Component } from '@angular/core';
import { MenuLateral } from '../../modelos/menu-lateral';
import { BarraLateral } from '../menu/barra-lateral/barra-lateral';

@Component({
  imports: [BarraLateral],
  selector: 'app-comparador-de-super',
  styleUrl: './comparador-de-super.css',
  templateUrl: './comparador-de-super.html',
})
export class ComparadorDeSuper {
  menuLateral: MenuLateral[] = [
    { id: 1, opcionMenu: 'Escanear factura' },
  ];
}
