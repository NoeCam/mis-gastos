import { Component, signal } from '@angular/core';
import { BarraSuperior } from './componentes/menu/barra-superior/barra-superior';
import { PieDePagina } from './componentes/pie-de-pagina/pie-de-pagina';
import { Encabezado } from './componentes/encabezado/encabezado';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [
    RouterOutlet,
    Encabezado,  
    BarraSuperior,
    PieDePagina
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('misgastos');
}
