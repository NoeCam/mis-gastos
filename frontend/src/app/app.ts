import { Component, signal } from '@angular/core';
import { BarraLateral } from './components/menu/barra-lateral/barra-lateral';
import { BarraSuperior } from './components/menu/barra-superior/barra-superior';
import { PieDePagina } from './components/pie-de-pagina/pie-de-pagina';
import { Encabezado } from './components/encabezado/encabezado';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet,
    Encabezado, 
    BarraLateral, 
    BarraSuperior, 
    PieDePagina],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('misgastos');
}
