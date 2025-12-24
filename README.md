# MediSmart Landing Page - Angular 17

Landing page de MediSmart adaptada a Angular 17 con componentes standalone.

## 📁 Estructura del Proyecto

```
medismart-angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── header/
│   │   │   ├── hero/
│   │   │   ├── certificados/
│   │   │   ├── servicios/
│   │   │   ├── impacto/
│   │   │   ├── plataforma/
│   │   │   ├── farmacia/
│   │   │   ├── programas/
│   │   │   ├── beneficios-salud/
│   │   │   ├── nuestros-beneficios/
│   │   │   ├── testimonios/
│   │   │   ├── cuidamos/
│   │   │   ├── destacado/
│   │   │   └── footer/
│   │   └── app.component.ts
│   ├── styles.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
├── tsconfig.json
└── tsconfig.app.json
```

## 🚀 Instalación

1. **Clonar o copiar el proyecto**

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en desarrollo**
```bash
ng serve
```

4. **Abrir en el navegador**
```
http://localhost:4200
```

## 🏗️ Build para Producción

```bash
ng build --configuration production
```

Los archivos compilados estarán en `dist/medismart-landing/`

## 🧩 Componentes

| Componente | Descripción |
|------------|-------------|
| `HeaderComponent` | Navegación con logo, menú y botones de acción |
| `HeroComponent` | Banner principal con slider automático |
| `CertificadosComponent` | Logos de certificaciones y reconocimientos |
| `ServiciosComponent` | Grid de servicios con cards |
| `ImpactoComponent` | Estadísticas de impacto regional |
| `PlataformaComponent` | Sección de plataforma digital |
| `FarmaciaComponent` | Sección de farmacia digital |
| `ProgramasComponent` | Lista de servicios y programas |
| `BeneficiosSaludComponent` | Beneficios de salud con iconos |
| `NuestrosBeneficiosComponent` | Lista de beneficios empresariales |
| `TestimoniosComponent` | Carrusel de testimonios |
| `CuidamosComponent` | Sección con mensaje destacado |
| `DestacadoComponent` | Tabs con logos de medios |
| `FooterComponent` | Pie de página con enlaces y redes sociales |

## ✨ Características

- ✅ Angular 17 con Standalone Components
- ✅ SCSS para estilos
- ✅ Diseño 100% responsive
- ✅ Animaciones con Angular Animations
- ✅ Tipografía Poppins + Playfair Display
- ✅ Font Awesome para iconos
- ✅ Variables CSS para temas consistentes

## 🎨 Personalización

### Colores
Los colores principales están definidos en `src/styles.scss`:

```scss
:root {
  --primary-green: #00C9A7;
  --primary-teal: #0B8A8A;
  --primary-purple: #7C3AED;
  --dark-blue: #1A1F36;
  --dark-bg: #0F1419;
}
```

### Imágenes
Las imágenes actuales son placeholders de Unsplash. Reemplázalas con las imágenes reales del proyecto.

## 📱 Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## 🔧 Requisitos

- Node.js 18+
- Angular CLI 17+

## 📄 Licencia

Este proyecto es solo para fines educativos y de demostración.
