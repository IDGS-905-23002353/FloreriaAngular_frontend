import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {
  private apiUrl = 'https://localhost:7203/api/productos'; // Cambia por tu puerto real de .NET

  constructor(private http: HttpClient) { }

  // Método para obtener productos con filtros opcionales
  getProductos(nombre?: string, categoriaId?: number): Observable<any[]> {
    let url = this.apiUrl;
    let params: string[] = [];

    if (nombre) params.push(`nombre=${nombre}`);
    if (categoriaId) params.push(`categoriaId=${categoriaId}`);

    if (params.length > 0) {
      url += '?' + params.join('&');
    }

    return this.http.get<any[]>(url);
  }
}
