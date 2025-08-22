import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CarritoService } from '../../servicio/carrito.service';
import { Producto } from '../../modelos/producto.model';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
 // Variable que almacena la cantidad total de productos en el carrito
cantidadProductos: number = 0;

  // Indica si el modo oscuro está activado o no
  modoOscuroActivado = false;

// Constructor donde inyectamos el servicio del carrito
constructor(private carritoService: CarritoService) {}

// Método que se ejecuta automáticamente cuando se inicializa el componente
ngOnInit(): void {
  // Nos suscribimos al observable del carrito que emite los cambios del contenido del carrito
  this.carritoService.carrito$.subscribe({
    
    // Si la suscripción recibe un nuevo valor (una lista de productos)
    next: (productos) => {
      // Se calcula la cantidad total de productos sumando las cantidades individuales
      // reduce recorre el arreglo acumulando la suma de item.cantidad
      this.cantidadProductos = productos.reduce((total, item) => total + item.cantidad, 0);
    },

    // Si ocurre un error durante la suscripción (por ejemplo, falla al obtener los datos)
    error: () => {
      
      // Se asigna 0 como valor por defecto a cantidadProductos en caso de error
      this.cantidadProductos = 0;
    }
  });
  
    // Al iniciar, recuperamos del localStorage si el usuario ya había activado el modo oscuro antes
    if (typeof window !== 'undefined' && window.localStorage) {
      this.modoOscuroActivado = localStorage.getItem('modoOscuro') === 'true';
    }

    // Aplicamos el modo oscuro/claro según el valor recuperado
    this.aplicarModoOscuro();
  }

  // Método que se ejecuta al hacer clic en el botón de modo claro/oscuro
  alternarModoOscuro() {
    // Cambiamos el valor al opuesto
    this.modoOscuroActivado = !this.modoOscuroActivado;

    // Guardamos el nuevo valor en localStorage si estamos en el navegador
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('modoOscuro', String(this.modoOscuroActivado));
    }

    // Aplicamos el modo correspondiente (agregando o quitando la clase)
    this.aplicarModoOscuro();
  }

// Método privado que aplica o quita el modo oscuro según el valor de 'modoOscuroActivado'
private aplicarModoOscuro() {
  // Verificamos que estemos en un entorno donde existe 'document' (es decir, en el navegador)
  if (typeof document !== 'undefined') {
    
    // Si el modo oscuro está activado...
    if (this.modoOscuroActivado) {
      // ...agregamos la clase 'dark-mode' al body del documento
      // Esto hace que se apliquen todos los estilos definidos en CSS para el modo oscuro
      document.body.classList.add('dark-mode');
    } else {
      // Si el modo oscuro NO está activado, quitamos la clase 'dark-mode' del body
      // Así vuelve al modo claro
      document.body.classList.remove('dark-mode');
    }
  }
} 
}




