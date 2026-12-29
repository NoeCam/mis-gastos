export interface Articulos {
    id: number,
    nombre: string,
    descripcion?: string,
    cantidad: number,
    tipo: string,
    hayEnCasa?: boolean,
    super?: string
}
