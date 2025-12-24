import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Programa {
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-programas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './programas.component.html',
  styleUrls: ['./programas.component.scss']
})
export class ProgramasComponent {
  programas: Programa[] = [
    {
      titulo: 'Telemedicina: de citas medicas usando voz',
      descripcion: 'Agenda tu cita medica con nuestro agente de inteligencia artificial mediante tu voz sin necesidad de rellenar tediosos formularios'
    },
    {
      titulo: 'Plan integral de salud mental',
      descripcion: 'Programas de bienestar emocional con psicólogos certificados y herramientas de autogestión profesional, disponibles y personalizados.'
    },
    {
      titulo: 'Atención médica inteligente',
      descripcion: 'Con la atención médica inteligente y las herramientas digitales, el proceso de cuidar la salud de tus colaboradores es más sencillo.'
    },
    {
      titulo: 'Bienestar continuo',
      descripcion: 'El bienestar como prioridad de cada día con rutinas y hábitos personalizados.'
    }
  ];
}
