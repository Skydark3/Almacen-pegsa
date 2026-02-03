import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  stock: number;
  entradas: number;
  salidas: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [FormsModule,CommonModule]   
})
export class App {
  productos: Producto[] = [
    { id: 1, nombre: 'Adhesivos', descripcion: 'Pegamentos industriales', stock: 100, entradas: 50, salidas: 20 },
    { id: 2, nombre: 'Resinas', descripcion: 'Resinas sintéticas', stock: 80, entradas: 30, salidas: 10 },
    { id: 3, nombre: 'Limpieza', descripcion: 'Productos de limpieza', stock: 200, entradas: 100, salidas: 40 },
    { id: 4, nombre: 'Automotriz', descripcion: 'Insumos automotrices', stock: 150, entradas: 70, salidas: 30 },
    { id: 5, nombre: 'Ferretero', descripcion: 'Herramientas y accesorios', stock: 120, entradas: 60, salidas: 25 }
  ];

  productoSeleccionado: Producto = { id: 0, nombre: '', descripcion: '', stock: 0, entradas: 0, salidas: 0 };
  editando = false;

  guardarProducto() {
    if (this.editando) {
      const index = this.productos.findIndex(p => p.id === this.productoSeleccionado.id);
      if (index !== -1) this.productos[index] = { ...this.productoSeleccionado };
      this.editando = false;
    } else {
      this.productoSeleccionado.id = this.productos.length + 1;
      this.productos.push({ ...this.productoSeleccionado });
    }
    this.productoSeleccionado = { id: 0, nombre: '', descripcion: '', stock: 0, entradas: 0, salidas: 0 };
  }

  editarProducto(producto: Producto) {
    this.productoSeleccionado = { ...producto };
    this.editando = true;
  }

  eliminarProducto(id: number) {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}
