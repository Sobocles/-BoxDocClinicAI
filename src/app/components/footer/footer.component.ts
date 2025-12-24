import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

interface FooterLink {
  texto: string;
  url: string;
}

interface FooterColumn {
  titulo: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  footerContent: any = {};
  footerColumns: FooterColumn[] = [];

  socialLinks = [
    { icono: 'fab fa-facebook-f' },
    { icono: 'fab fa-instagram' },
    { icono: 'fab fa-linkedin-in' },
    { icono: 'fab fa-youtube' }
  ];

  constructor(private translationService: TranslationService) {
    this.updateContent();
    this.translationService.currentLanguage$.subscribe(() => {
      this.updateContent();
    });
  }

  updateContent() {
    this.footerContent = this.translationService.translate('footer');
    const columns = this.footerContent.columns || [];
    this.footerColumns = columns.map((col: any) => ({
      titulo: col.title,
      links: col.links.map((link: string) => ({
        texto: link,
        url: '#'
      }))
    }));
  }
}
