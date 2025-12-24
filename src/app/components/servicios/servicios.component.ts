import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

interface Servicio {
  imagen: string;
  badge: string;
  descripcion: string;
}

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.scss']
})
export class ServiciosComponent {
  activeTab = 'fisica';
  servicesContent: any = {};
  servicios: Servicio[] = [];

  private imageUrls = [
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400',
    'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=400',
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
    'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400'
  ];

  constructor(private translationService: TranslationService) {
    this.updateContent();
    this.translationService.currentLanguage$.subscribe(() => {
      this.updateContent();
    });
  }

  updateContent() {
    this.servicesContent = this.translationService.translate('services');
    const items = this.servicesContent.items || [];
    this.servicios = items.map((item: any, index: number) => ({
      imagen: this.imageUrls[index] || this.imageUrls[0],
      badge: item.badge,
      descripcion: item.description
    }));
  }
}
