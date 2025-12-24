import { Component, OnInit, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Stat {
  number: string;
  target: number;
  label: string;
  suffix: string;
}

@Component({
  selector: 'app-impacto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './impacto.component.html',
  styleUrls: ['./impacto.component.scss']
})
export class ImpactoComponent implements OnInit {
  @ViewChildren('statNumber') statNumbers!: QueryList<ElementRef>;

  stats: Stat[] = [
    { number: '350+', target: 350, label: 'Clientes corporativos', suffix: '+' },
    { number: '7MM+', target: 7, label: 'Usuarios activos', suffix: 'MM+' },
    { number: '50.000', target: 50000, label: 'Consultas mensuales', suffix: '' }
  ];

  ngOnInit() {
    // Counter animation could be implemented with Intersection Observer
  }
}
