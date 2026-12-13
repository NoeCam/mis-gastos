import { Routes } from '@angular/router';
import { Perfil } from './componentes/encabezado/perfil/perfil';
import { ListaDeCompras } from './componentes/menu/lista-de-compras/lista-de-compras';
import { Finanzas } from './componentes/menu/finanzas/finanzas';
import { ComparadorDeSuper } from './componentes/menu/comparador-de-super/comparador-de-super';

export const routes: Routes = [
    { path: 'perfil', component: Perfil },
    { path: 'finanzas', component: Finanzas },
    { path: 'comparador-de-super', component: ComparadorDeSuper },
    { path: 'lista-de-compras', component: ListaDeCompras },
];
