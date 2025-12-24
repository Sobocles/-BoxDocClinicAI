import { Component } from '@angular/core';
import { HeroEmpresasComponent } from '../../components/hero-empresas/hero-empresas.component';
import { MetricsComponent } from '../../components/metrics/metrics.component';
import { DemoFormComponent } from '../../components/demo-form/demo-form.component';

@Component({
  selector: 'app-para-empresas',
  standalone: true,
  imports: [HeroEmpresasComponent, MetricsComponent, DemoFormComponent],
  templateUrl: './para-empresas.component.html',
  styleUrls: ['./para-empresas.component.scss']
})
export class ParaEmpresasComponent {
}
