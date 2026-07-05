import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  imports: [],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {
  constructor(private router: Router) {}

  irAProductos() {
    // Animación simple de salida antes de navegar
    document.body.style.opacity = '0';
    setTimeout(() => {
      this.router.navigate(['/productos']);
      document.body.style.opacity = '1';
    }, 500);
  }
}