import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductosService } from '../../services/productos.service';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './listado-productos.component.html',
  styleUrls: ['./listado-productos.component.css']
})
export class ListadoProductosComponent implements OnInit {
  todosLosProductos: any[] = []; // Lista original de la API
  filtroBusqueda: string = '';
  categoriaSeleccionada: string = 'Todas';

  constructor(private service: ProductosService) {}

  ngOnInit(): void {
    this.service.getProductos().subscribe(data => {
      this.todosLosProductos = data;
    });
  }

  // En tu método get productosFiltrados()
get productosFiltrados() {
  return this.todosLosProductos.filter(p => {
    const coincideNombre = p.nombre.toLowerCase().includes(this.filtroBusqueda.toLowerCase());
    
    // Aquí validamos que p.categoria exista y comparamos su nombre
    const coincideCategoria = this.categoriaSeleccionada === 'Todas' || 
                              p.categoria?.nombre === this.categoriaSeleccionada;
    
    return coincideNombre && coincideCategoria;
  });
}
}
