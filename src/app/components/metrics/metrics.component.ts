import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Metric {
  title: string;
  value: string;
  description: string;
  icon: string;
  linkText: string;
}

interface Category {
  name: string;
  active: boolean;
}

@Component({
  selector: 'app-metrics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './metrics.component.html',
  styleUrls: ['./metrics.component.scss']
})
export class MetricsComponent {
  activeTab: string = 'metricas';

  tabs = [
    { id: 'metricas', label: 'Métricas de Valor' },
    { id: 'impacto', label: 'Impacto Empresas' }
  ];

  metrics: Metric[] = [
    {
      title: 'Mejora la calidad de vida',
      value: '95%',
      description: 'De satisfacción de usuarios',
      icon: 'heart',
      linkText: 'Ver detalles →'
    },
    {
      title: 'Reducción ausentismo laboral',
      value: '40%',
      description: 'Menos días de ausencia',
      icon: 'calendar',
      linkText: 'Ver estudio →'
    },
    {
      title: 'Ahorro en costos',
      value: '35%',
      description: 'En gastos de salud',
      icon: 'chart',
      linkText: 'Ver análisis →'
    },
    {
      title: 'Tiempo de respuesta',
      value: '< 5 min',
      description: 'Atención inmediata',
      icon: 'clock',
      linkText: 'Conocer más →'
    },
    {
      title: 'Cobertura nacional',
      value: '100%',
      description: 'En todo el país',
      icon: 'map',
      linkText: 'Ver cobertura →'
    },
    {
      title: 'Satisfacción empresarial',
      value: '98%',
      description: 'Empresas satisfechas',
      icon: 'star',
      linkText: 'Ver casos →'
    }
  ];

  categories: Category[] = [
    { name: 'Telemedicina', active: true },
    { name: 'Salud Mental', active: false },
    { name: 'Prevención', active: false },
    { name: 'Farmacia Digital', active: false }
  ];

  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }

  toggleCategory(index: number) {
    this.categories[index].active = !this.categories[index].active;
  }
}
