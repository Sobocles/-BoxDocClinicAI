import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

interface Beneficio {
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-nuestros-beneficios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nuestros-beneficios.component.html',
  styleUrls: ['./nuestros-beneficios.component.scss']
})
export class NuestrosBeneficiosComponent {
  benefitsContent: any = {};
  beneficios: Beneficio[] = [];

  constructor(private translationService: TranslationService) {
    this.updateContent();
    this.translationService.currentLanguage$.subscribe(() => {
      this.updateContent();
    });
  }

  updateContent() {
    this.benefitsContent = this.translationService.translate('benefits');
    const items = this.benefitsContent.items || [];
    this.beneficios = items.map((item: any) => ({
      titulo: item.title,
      descripcion: item.description
    }));
  }
}
