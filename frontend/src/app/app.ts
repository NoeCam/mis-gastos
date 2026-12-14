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

  menuLateralPerfil: MenuLateral[] = [
    { id: 1, opcionMenu: 'Editar' },
    { id: 2, opcionMenu: 'Cerrar sesión' },
  ];

  menuLateralFinanzas: MenuLateral[] = [ 
    { id: 1, opcionMenu: 'Resumen' }, 
    { id: 2, opcionMenu: 'Ingresos' }, 
    { id: 3, opcionMenu: 'Egresos' }, 
    { id: 4, opcionMenu: 'Edición' }
  ];
  
  menuLateralListaDeCompras: MenuLateral[] = [
    { id: 1, opcionMenu: 'Agregar' },
    { id: 2, opcionMenu: 'Eliminar' },
    { id: 3, opcionMenu: 'Editar' }
  ];

  menuLateralComparadorDeSuper: MenuLateral[] = [
    { id: 1, opcionMenu: 'Escanear factura' },
  ];

  private ruta = inject(Router);

  private url = signal(this.ruta.url);

  constructor() {
    this.ruta.events
      .pipe(filter((evento) => evento instanceof NavigationEnd))
      .subscribe((evento) => this.url.set(evento.urlAfterRedirects));
  }

  menuActual = computed(() => {
    switch (this.url()) {
      case '/perfil': return this.menuLateralPerfil;
      case '/finanzas': return this.menuLateralFinanzas;
      case '/lista-de-compras': return this.menuLateralListaDeCompras;
      case '/comparador-de-super': return this.menuLateralComparadorDeSuper;
      default: return [];
    }
  }) 
}
