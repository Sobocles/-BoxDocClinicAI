# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MediSmart Landing is a single-page Angular 17 application for a digital health platform. It's built entirely with **standalone components** (no NgModules) and uses inline templates/styles within TypeScript files.

## Essential Commands

### Development
```bash
npm install           # Install dependencies
ng serve              # Start dev server at http://localhost:4200
ng build              # Production build (outputs to dist/medismart-landing/)
ng build --watch --configuration development  # Watch mode for development
```

### Testing
```bash
ng test               # Run unit tests
```

## Architecture

### Bootstrap & Application Setup

- **Entry point**: `src/main.ts` uses `bootstrapApplication()` with standalone components
- **Providers**: Router and Animations are provided at the application level
- **No routing**: Currently configured with empty routes array (`provideRouter([])`)

### Component Architecture

**All components are standalone** with the following pattern:
- Selector: `app-<component-name>`
- Inline templates using template literals
- Inline styles using SCSS
- Import `CommonModule` for structural directives (*ngFor, *ngIf)

**Component Organization**:
- Components live in `src/app/components/<component-name>/`
- Each component is self-contained: `.component.ts`, `.component.scss`, `.component.html` (though most use inline templates/styles)
- `AppComponent` (src/app/app.component.ts:18) imports and composes all page sections

### Page Structure

The landing page is composed of these sections in order (src/app/app.component.ts:39-54):
1. Header (navigation)
2. Hero (main banner with auto-playing slider)
3. Certificados (certifications)
4. Servicios (services grid)
5. Impacto (regional impact stats)
6. Plataforma (digital platform section)
7. Farmacia (digital pharmacy)
8. Programas (programs list)
9. Beneficios-Salud (health benefits)
10. Nuestros-Beneficios (business benefits)
11. Testimonios (testimonials carousel)
12. Cuidamos (highlighted message)
13. Destacado (media logos tabs)
14. Footer

### Styling System

**Global Styles** (`src/styles.scss`):
- CSS custom properties for colors, shadows, and spacing
- Primary colors: `--primary-green` (#00C9A7), `--primary-teal` (#0B8A8A), `--primary-purple` (#7C3AED)
- Dark theme colors: `--dark-blue` (#1A1F36), `--dark-bg` (#0F1419)
- Typography: Poppins (body), Playfair Display (italic highlights)
- Utility classes for highlights, underlines, buttons

**Component Styles**:
- Inline SCSS in component decorators
- Nested selectors and SCSS features are supported
- Responsive breakpoints: mobile (<768px), tablet (768-1024px), desktop (>1024px)

### State Management & Interactivity

**Component State Examples**:
- **HeroComponent** (src/app/components/hero/hero.component.ts:136): Auto-playing slider with interval management, implements OnInit/OnDestroy for cleanup
- **TestimoniosComponent** (src/app/components/testimonios/testimonios.component.ts:134): Carousel with prev/next navigation, uses Angular animations

**Animations**:
- `provideAnimations()` enabled in main.ts
- Components can use `@angular/animations` (see TestimoniosComponent for fadeInOut example)
- CSS animations defined in styles.scss (fadeInUp, pulse)

## TypeScript Configuration

- **Strict mode enabled**: All strict compiler options are on
- **Target**: ES2022
- **Module resolution**: bundler (Angular 17 default)
- **Experimental decorators**: Enabled for Angular decorators

## Key Patterns

1. **Standalone Components**: Always set `standalone: true` and import dependencies in the imports array
2. **Inline Templates/Styles**: Most components use template literals for templates and styles arrays
3. **CommonModule**: Import for *ngFor, *ngIf, etc.
4. **Lifecycle Cleanup**: Components using intervals/subscriptions implement OnDestroy (see HeroComponent)
5. **Typed Interfaces**: Define interfaces for data structures (e.g., Testimonio interface in TestimoniosComponent)

## Development Notes

- Images currently use Unsplash placeholders - replace with actual assets when available
- Project uses Angular 17's standalone API throughout - do not create NgModules
- Font Awesome icons are used via CDN (referenced in templates as `<i class="fas fa-...">`)
- No backend integration yet - all data is hardcoded in component classes
