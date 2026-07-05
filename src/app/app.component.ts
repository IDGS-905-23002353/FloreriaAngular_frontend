import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// 1. Importa tus componentes aquí
import { CabeceraComponent } from './components/cabecera/cabecera.component';
import { FooterComponent } from './components/footer/footer.component';

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Agrégalos al array de imports
  imports: [RouterOutlet, CabeceraComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'appFloreria';
}



@Injectable({ providedIn: 'root' })
export class ProductosService {
  private apiUrl = 'https://localhost:7001/api/productos'; // Ajusta según tu puerto

  constructor(private http: HttpClient) {}

  getProductos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
