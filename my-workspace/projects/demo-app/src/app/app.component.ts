import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importamos el botón directamente desde nuestra librería pública
import { ButtonComponent } from 'ui-lib';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ButtonComponent], // Inyectamos el componente aquí
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  
  // Función de prueba para el evento clicked()
  probarClick() {
    alert('¡Excelente! El botón funciona y emitió el evento correctamente.');
  }
}