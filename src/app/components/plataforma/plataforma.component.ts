import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-plataforma',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './plataforma.component.html',
  styleUrls: ['./plataforma.component.scss']
})
export class PlataformaComponent {
  platformContent: any = {};

  constructor(private translationService: TranslationService) {
    this.updateContent();
    this.translationService.currentLanguage$.subscribe(() => {
      this.updateContent();
    });
  }

  updateContent() {
    this.platformContent = this.translationService.translate('platform');
  }
}
