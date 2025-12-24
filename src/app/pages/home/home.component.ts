import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { CertificadosComponent } from '../../components/certificados/certificados.component';
import { ServiciosComponent } from '../../components/servicios/servicios.component';
import { ImpactoComponent } from '../../components/impacto/impacto.component';
import { PlataformaComponent } from '../../components/plataforma/plataforma.component';
import { FarmaciaComponent } from '../../components/farmacia/farmacia.component';
import { ProgramasComponent } from '../../components/programas/programas.component';
import { BeneficiosSaludComponent } from '../../components/beneficios-salud/beneficios-salud.component';
import { NuestrosBeneficiosComponent } from '../../components/nuestros-beneficios/nuestros-beneficios.component';
import { TestimoniosComponent } from '../../components/testimonios/testimonios.component';
import { CuidamosComponent } from '../../components/cuidamos/cuidamos.component';
import { DestacadoComponent } from '../../components/destacado/destacado.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    CertificadosComponent,
    ServiciosComponent,
    ImpactoComponent,
    PlataformaComponent,
    FarmaciaComponent,
    ProgramasComponent,
    BeneficiosSaludComponent,
    NuestrosBeneficiosComponent,
    TestimoniosComponent,
    CuidamosComponent,
    DestacadoComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
}
