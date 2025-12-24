import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-destacado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destacado.component.html',
  styleUrls: ['./destacado.component.scss']
})
export class DestacadoComponent {
  activeTab = 'Startups';
  tabs = ['Startups', 'Empresas', 'Soporte SAC'];
  logos = ['El Comercio', 'La República', 'Gestión', 'Publimetro', 'Peru21'];
}
