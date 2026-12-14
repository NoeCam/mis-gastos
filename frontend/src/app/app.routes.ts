import { Routes } from '@angular/router';
import { Perfil } from './componentes/encabezado/perfil/perfil';
import { Finanzas } from './componentes/finanzas/finanzas';
import { ComparadorDeSuper } from './componentes/comparador-de-super/comparador-de-super';
import { ListaDeCompras } from './componentes/lista-de-compras/lista-de-compras';

export const routes: Routes = [
    { path: 'perfil', component: Perfil },
    { path: 'finanzas', component: Finanzas },
    { path: 'comparador-de-super', component: ComparadorDeSuper },
    { path: 'lista-de-compras', component: ListaDeCompras },
];
