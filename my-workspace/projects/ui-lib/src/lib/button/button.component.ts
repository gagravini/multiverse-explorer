import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  // Definición de Inputs usando Signals API
  label = input.required<string>();
  variant = input<'primary' | 'secondary' | 'danger'>('primary');
  size = input<'sm' | 'md' | 'lg'>('md');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);

  // Definición del Output
  clicked = output<void>();

  onClick() {
    // Solo emite el evento si no está deshabilitado y no está cargando
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit();
    }
  }

  // Método para gestionar las clases de Tailwind dinámicamente
  get baseClasses(): string {
    let classes = 'inline-flex items-center justify-center font-medium rounded transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ';
    
    // Tamaños
    switch (this.size()) {
      case 'sm': classes += 'px-3 py-1.5 text-sm '; break;
      case 'lg': classes += 'px-5 py-3 text-lg '; break;
      default: classes += 'px-4 py-2 text-base '; break; // md
    }

    // Variantes (colores inspirados en Rick & Morty)
    switch (this.variant()) {
      case 'secondary': classes += 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400 '; break;
      case 'danger': classes += 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-400 '; break;
      default: classes += 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-400 '; break; // primary
    }

    // Estados disabled/loading
    if (this.disabled() || this.loading()) {
      classes += 'opacity-60 cursor-not-allowed ';
    }

    return classes;
  }
}