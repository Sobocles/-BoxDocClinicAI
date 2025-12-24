import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

interface Testimonio {
  titulo: string;
  texto: string;
  empresa: string;
}

@Component({
  selector: 'app-testimonios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonios.component.html',
  styleUrls: ['./testimonios.component.scss'],
  animations: [
    trigger('fadeInOut', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class TestimoniosComponent {
  currentIndex = 0;

  testimonios: Testimonio[] = [
    {
      titulo: 'Cumplió todas mis expectativas',
      texto: 'Pensamos que sería difícil el proceso, y cumplió todas mis expectativas, excelente atención y la disposición. Muy recomendable',
      empresa: 'Supe Soluciones'
    },
    {
      titulo: 'Excelente servicio',
      texto: 'La plataforma de telemedicina ha transformado la manera en que nuestros colaboradores acceden a la salud. Rápido y eficiente.',
      empresa: 'Tech Corp'
    },
    {
      titulo: 'Impacto positivo en nuestra empresa',
      texto: 'Desde que implementamos MediSmart, hemos visto una reducción significativa en el ausentismo laboral.',
      empresa: 'Global Industries'
    }
  ];

  prevTestimonio() {
    this.currentIndex = this.currentIndex === 0
      ? this.testimonios.length - 1
      : this.currentIndex - 1;
  }

  nextTestimonio() {
    this.currentIndex = (this.currentIndex + 1) % this.testimonios.length;
  }
}
