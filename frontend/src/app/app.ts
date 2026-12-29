import { Component, computed, inject, signal } from '@angular/core';
import { BarraLateral } from './componentes/menu/barra-lateral/barra-lateral';
import { BarraSuperior } from './componentes/menu/barra-superior/barra-superior';
import { PieDePagina } from './componentes/pie-de-pagina/pie-de-pagina';
import { Encabezado } from './componentes/encabezado/encabezado';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { MenuLateral } from './modelos/menu-lateral';
import { filter } from 'rxjs';

@Component({
  imports: [
    RouterOutlet,
    Encabezado,  
    BarraSuperior,
    BarraLateral, 
    PieDePagina
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('misgastos');
}
