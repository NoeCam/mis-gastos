import { Component } from '@angular/core';
import { MenuLateral } from '../../../modelos/menu-lateral';
import { BarraLateral } from '../../menu/barra-lateral/barra-lateral';

@Component({
  imports: [BarraLateral],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export class Perfil {
  menuLateral: MenuLateral[] = [
    { id: 1, opcionMenu: 'Editar' },
    { id: 2, opcionMenu: 'Cerrar sesión' },
  ];
}
