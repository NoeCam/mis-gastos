import { Component } from '@angular/core';
import { MenuLateral } from '../../modelos/menu-lateral';
import { BarraLateral } from '../menu/barra-lateral/barra-lateral';

@Component({
  imports: [BarraLateral],
  selector: 'app-finanzas',
  styleUrl: './finanzas.css',
  templateUrl: './finanzas.html',
})
export class Finanzas {
  menuLateral: MenuLateral[] = [ 
    { id: 1, opcionMenu: 'Resumen' }, 
    { id: 2, opcionMenu: 'Ingresos' }, 
    { id: 3, opcionMenu: 'Egresos' }, 
    { id: 4, opcionMenu: 'Edición' }
  ];
}
