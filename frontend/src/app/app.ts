import { Component, signal } from '@angular/core';
import { BarraLateral } from './components/menu/barra-lateral/barra-lateral';
import { BarraSuperior } from './components/menu/barra-superior/barra-superior';
import { BarraSuperiorSecundaria } from './components/menu/barra-superior-secundaria/barra-superior-secundaria';

@Component({
  imports: [BarraLateral, BarraSuperior, BarraSuperiorSecundaria],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('misgastos');
}
