// src/app/carrito/carrito.component.ts
import { Component, computed, inject } from '@angular/core';
import { CarritoService } from '../services/carrito';
import { CurrencyPipe, NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CurrencyPipe, NgIf, NgFor],
  templateUrl: 'carrito.html',
  styleUrls: ['carrito.css']
})
export class CarritoComponent {
  private carritoService = inject(CarritoService);

  carrito = this.carritoService.productos;
  total = computed(() => this.carritoService.total());
  productosConCantidad = computed(() => this.carritoService.obtenerProductosConCantidad());

  quitar(id: number) {
    this.carritoService.quitar(id);
  }

  vaciar() {
    this.carritoService.vaciar();
  }

  exportarXML() {
    this.carritoService.exportarXML();
  }
}