import { ChangeDetectorRef, Component} from '@angular/core';
import { MenuLateral } from '../../modelos/menu-lateral';
import { BarraLateral } from '../menu/barra-lateral/barra-lateral';
import { Articulos } from '../../modelos/articulos';
import { PendientesDeCompra } from './pendientes-de-compra/pendientes-de-compra';
import { ComprasResueltas } from './compras-resueltas/compras-resueltas';
import { HttpClient } from '@angular/common/http';
import { CrearArticulo } from './crear-articulo/crear-articulo';

@Component({
  imports: [BarraLateral, PendientesDeCompra, ComprasResueltas, CrearArticulo],
  selector: 'app-lista-de-compras',
  styleUrl: './lista-de-compras.css',
  templateUrl: './lista-de-compras.html',
})

export class ListaDeCompras {
  menuLateral: MenuLateral[] = [
    { id: 1, opcionMenu: 'Lista', routerLink: '/lista-de-compras' },
  ];

  // booleano para mostrar el modal de creación de nuevo artículo
  mostrarCrearNuevoArticulo = false;

  // Lee el JSON
  listaDeArticulosDelHogar: Articulos[] = [];

  constructor(private clienteHTTP: HttpClient, private detectorCambios: ChangeDetectorRef) { }
  ngOnInit(): void {
    this.clienteHTTP.get<Omit<Articulos, 'id'>[]>('/data/listaDeArticulosDelHogar.json').subscribe({
      next: (datos) => {
        this.listaDeArticulosDelHogar = datos.map((lista, indice) => ({ ...lista, id: indice + 1 }));
        this.detectorCambios.markForCheck();
      }
    });
  }

  // Las próximas 3 funciones son los botones de carrito y papelera que cambian un artículo de una lista a la otra.
  pendienteDeCompra(): Articulos[] {
    return this.listaDeArticulosDelHogar.filter(listaDeArticulosDelHogar => !listaDeArticulosDelHogar.hayEnCasa);
  }

  compraResuelta(): Articulos[] {
    return this.listaDeArticulosDelHogar.filter(listaDeArticulosDelHogar => listaDeArticulosDelHogar.hayEnCasa);
  }

  actualizarCompraResuelta(articuloEnCesta: Articulos): void {
    this.listaDeArticulosDelHogar = this.listaDeArticulosDelHogar.map(lista => {
      if(lista.id == articuloEnCesta.id) {
        if (lista.hayEnCasa) {
          return { ...lista, hayEnCasa: false };
        } else {
          return { ...lista, hayEnCasa: true };
        }
      } else {
        return lista;
      }
    })
  }

  // Es para actualizar la cantidad de cada articulo que quiero comprar
  cambiarCantidad(artic: Articulos): void {
    this.listaDeArticulosDelHogar = this.listaDeArticulosDelHogar.map(lista =>
      lista.id === artic.id ? { ...lista, cantidad: artic.cantidad } : lista
    );
  }

  // Crear nuevo Artículo
  crearArticulo(nuevo: Omit<Articulos, 'id'>): void {
    const id = this.listaDeArticulosDelHogar.reduce((maximo, articulo) => Math.max(maximo, articulo.id), 0) + 1;
    this.listaDeArticulosDelHogar.push({...nuevo, id});
    this.mostrarCrearNuevoArticulo = false;
  }
}
