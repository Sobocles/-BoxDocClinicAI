import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslationService } from '../../services/translation.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroVideo') videoElement!: ElementRef<HTMLVideoElement>;

  // Ruta al video
  videoSource = 'assets/videos/hero-video.mp4';
  isVideoPlaying = false; // Inicialmente en false hasta que se confirme la reproducción
  heroContent: any = {};

  constructor(private translationService: TranslationService) {
    this.updateContent();
    this.translationService.currentLanguage$.subscribe(() => {
      this.updateContent();
    });
  }

  updateContent() {
    this.heroContent = this.translationService.translate('hero');
  }

  ngOnInit() {
    // El video se reproduce automáticamente con el atributo autoplay
  }

  ngAfterViewInit() {
    // Asegurar reproducción inmediata
    if (this.videoElement && this.videoElement.nativeElement) {
      const video = this.videoElement.nativeElement;

      // Forzar reproducción inmediata
      setTimeout(() => {
        video.muted = true; // Asegurar que esté silenciado
        video.play().then(() => {
          this.isVideoPlaying = true;
        }).catch(error => {
          console.log('Autoplay bloqueado:', error);
          this.isVideoPlaying = false;
        });
      }, 100);

      // También intentar cuando se carga el metadata
      video.addEventListener('loadedmetadata', () => {
        if (video.paused) {
          video.play().catch(error => {
            console.log('Reproducción bloqueada:', error);
            this.isVideoPlaying = false;
          });
        }
      });
    }
  }

  ngOnDestroy() {
    // Cleanup si es necesario
  }

  toggleVideoPlayback() {
    if (this.videoElement && this.videoElement.nativeElement) {
      const video = this.videoElement.nativeElement;
      if (this.isVideoPlaying) {
        video.pause();
      } else {
        video.play();
      }
      this.isVideoPlaying = !this.isVideoPlaying;
    }
  }
}
