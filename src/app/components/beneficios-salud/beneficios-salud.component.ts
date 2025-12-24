import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface BeneficioIcon {
  icono: string;
  nombre: string;
}

@Component({
  selector: 'app-beneficios-salud',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './beneficios-salud.component.html',
  styleUrls: ['./beneficios-salud.component.scss']
})
export class BeneficiosSaludComponent {
  beneficiosIcons: BeneficioIcon[] = [
    { icono: 'fas fa-user-md', nombre: 'Lentes' },
    { icono: 'fas fa-heartbeat', nombre: 'Flexibilidad' },
    { icono: 'fas fa-globe', nombre: 'Omni-channel' }
  ];

  features: string[] = [
    'Inclusivo',
    'Calidad de salud',
    'Extensivo a las familias'
  ];
}
