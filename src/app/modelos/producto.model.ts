export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  disponibilidad: boolean;
  cantidad?: number;
}

export interface Oferta {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  disponibilidad: boolean;
  cantidad?: number;
}
