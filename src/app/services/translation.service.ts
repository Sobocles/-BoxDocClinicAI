import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type Language = 'es' | 'en';

interface Translations {
  [key: string]: {
    [key: string]: any;
  };
}

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguage = new BehaviorSubject<Language>('es');
  public currentLanguage$ = this.currentLanguage.asObservable();

  private translations: Translations = {
    es: {
      hero: {
        title: 'Atención médica virtual de',
        titleHighlight: 'calidad',
        titleEnd: 'para adultos mayores en Chile',
        subtitle: 'Telemedicina profesional, seguimiento continuo y medicamentos a domicilio sin salir de casa'
      },
      services: {
        title: 'Servicios de',
        titleHighlight: 'Telemedicina',
        description: 'Atención médica virtual integral para adultos mayores y sus cuidadores, eliminando las barreras de acceso a la salud y facilitando el seguimiento continuo desde la comodidad del hogar.',
        items: [
          {
            badge: 'Videoconsultas Médicas',
            description: 'Atención virtual con especialistas sin necesidad de desplazamiento, ideal para pacientes postrados y sus cuidadores'
          },
          {
            badge: 'Medicamentos a Domicilio',
            description: 'Recetas electrónicas y entrega de medicamentos directamente en tu hogar'
          },
          {
            badge: 'Seguimiento Continuo',
            description: 'Control activo de tratamientos y estado del paciente hasta el alta médica completa'
          },
          {
            badge: 'Historial Centralizado',
            description: 'Toda la información médica en una sola plataforma accesible para médicos y especialistas'
          },
          {
            badge: 'Agendamiento en Línea',
            description: 'Sistema completo para agendar consultas, exámenes y procedimientos sin llamadas telefónicas'
          },
          {
            badge: 'Atención Psicológica',
            description: 'Apoyo emocional y terapia para cuidadores y pacientes, crucial durante el proceso de cuidado'
          }
        ]
      },
      platform: {
        subtitle: 'Conoce nuestra',
        title: 'Clínica Virtual',
        description: 'Un ecosistema integral de salud que centraliza tu historial médico, conecta con especialistas mediante videoconsultas, gestiona recetas y medicamentos, y permite agendar exámenes y cirugías, todo en una sola plataforma accesible desde cualquier dispositivo.',
        features: [
          'Historial clínico unificado',
          'Integración con Fonasa e Isapres',
          'Recetas y licencias electrónicas',
          'Costos accesibles para todos'
        ]
      },
      benefits: {
        title: 'Beneficios para',
        titleHighlight: 'Cuidadores y Pacientes',
        items: [
          {
            title: 'Sin desplazamientos necesarios',
            description: 'Elimina la necesidad de dejar al paciente solo para ir a centros de salud por recetas, medicamentos o consultas.'
          },
          {
            title: 'Atención coordinada y eficiente',
            description: 'Sin largas esperas, descoordinaciones ni múltiples viajes. Todo en un solo sistema centralizado.'
          },
          {
            title: 'Seguimiento completo del tratamiento',
            description: 'Registro digital de medicamentos, dosis y estado del paciente accesible para todo el equipo médico.'
          },
          {
            title: 'Apoyo continuo para cuidadores',
            description: 'Atención psicológica y médica para cuidadores sin descuidar al paciente, incluso después del fallecimiento.'
          },
          {
            title: 'Reducción de listas de espera',
            description: 'Acceso rápido a especialistas y agendamiento ágil de exámenes y procedimientos.'
          },
          {
            title: 'Costos accesibles',
            description: 'Atención de calidad a precios más bajos que la presencial, con opciones gratuitas para adultos mayores de 70 años.'
          }
        ]
      },
      footer: {
        description: 'Clínica virtual para adultos mayores en Chile. Atención médica de calidad, seguimiento continuo y medicamentos a domicilio, sin salir de casa.',
        columns: [
          {
            title: 'Servicios',
            links: [
              'Videoconsultas Médicas',
              'Medicamentos a Domicilio',
              'Atención Psicológica',
              'Seguimiento de Tratamientos'
            ]
          },
          {
            title: 'Para Pacientes',
            links: [
              'Adultos Mayores',
              'Cuidadores',
              'Agendamiento de Horas',
              'Historial Médico'
            ]
          },
          {
            title: 'Soporte',
            links: [
              'Centro de Ayuda',
              'Términos de Uso',
              'Privacidad HIPAA',
              'Contacto'
            ]
          }
        ],
        copyright: '© 2024 BocDoc. Todos los derechos reservados.',
        privacyPolicy: 'Política de Privacidad',
        terms: 'Términos y Condiciones'
      },
      login: {
        title: 'Bienvenido de nuevo',
        subtitle: 'Ingresa tus credenciales para acceder a tu cuenta',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'tu@email.com',
        passwordLabel: 'Contraseña',
        passwordPlaceholder: '********',
        rememberMe: 'Recordarme',
        forgotPassword: '¿Olvidaste tu contraseña?',
        submitButton: 'Iniciar Sesión',
        noAccount: '¿No tienes una cuenta?',
        registerLink: 'Regístrate aquí',
        orContinueWith: 'o continúa con',
        visualTitle: 'La solución de salud digital',
        visualTitleHighlight: 'más completa',
        visualTitleEnd: 'de América Latina',
        visualSubtitle: 'Accede a consultas médicas, farmacia digital, programas de bienestar y mucho más.',
        features: [
          'Consultas médicas 24/7',
          'Farmacia digital con entregas',
          'Programas de bienestar personalizados',
          'Acceso a especialistas'
        ],
        errors: {
          required: 'Este campo es requerido',
          email: 'Ingresa un correo electrónico válido',
          minLength: 'La contraseña debe tener al menos 6 caracteres'
        }
      },
      registro: {
        title: 'Crear cuenta',
        subtitle: 'Completa el formulario para comenzar tu experiencia de salud digital',
        accountType: 'Tipo de cuenta',
        accountTypes: {
          patient: 'Paciente Individual',
          company: 'Empresa'
        },
        fullNameLabel: 'Nombre completo',
        fullNamePlaceholder: 'Juan Pérez',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'tu@email.com',
        phoneLabel: 'Teléfono',
        phonePlaceholder: '1234567890',
        companyNameLabel: 'Nombre de la empresa',
        companyNamePlaceholder: 'Mi Empresa S.A.',
        passwordLabel: 'Contraseña',
        passwordPlaceholder: 'Mínimo 8 caracteres',
        confirmPasswordLabel: 'Confirmar contraseña',
        confirmPasswordPlaceholder: 'Repite tu contraseña',
        termsPrefix: 'Acepto los',
        termsLink: 'términos y condiciones',
        termsAnd: 'y la',
        privacyLink: 'política de privacidad',
        submitButton: 'Crear Cuenta',
        hasAccount: '¿Ya tienes una cuenta?',
        loginLink: 'Inicia sesión aquí',
        orRegisterWith: 'o regístrate con',
        visualTitle: 'Únete a la',
        visualTitleHighlight: 'revolución',
        visualTitleEnd: 'de salud digital',
        visualSubtitle: 'Miles de personas y empresas ya confían en nuestra plataforma para cuidar su salud.',
        stats: {
          users: '+50,000',
          usersLabel: 'Usuarios activos',
          companies: '+1,200',
          companiesLabel: 'Empresas aliadas',
          satisfaction: '95%',
          satisfactionLabel: 'Satisfacción'
        },
        benefits: [
          'Datos 100% seguros y encriptados',
          'Atención disponible 24/7',
          'Profesionales certificados'
        ],
        errors: {
          required: 'Este campo es requerido',
          email: 'Ingresa un correo electrónico válido',
          minLength: 'La contraseña debe tener al menos 8 caracteres',
          pattern: 'Ingresa un número de teléfono válido (10 dígitos)',
          passwordMismatch: 'Las contraseñas no coinciden',
          termsRequired: 'Debes aceptar los términos y condiciones'
        }
      }
    },
    en: {
      hero: {
        title: 'Quality virtual medical care',
        titleHighlight: 'for seniors',
        titleEnd: 'in Chile',
        subtitle: 'Professional telemedicine, continuous monitoring and home medication delivery without leaving home'
      },
      services: {
        title: 'Telemedicine',
        titleHighlight: 'Services',
        description: 'Comprehensive virtual medical care for seniors and their caregivers, eliminating barriers to healthcare access and facilitating continuous monitoring from the comfort of home.',
        items: [
          {
            badge: 'Medical Video Consultations',
            description: 'Virtual care with specialists without the need for travel, ideal for bedridden patients and their caregivers'
          },
          {
            badge: 'Home Medication Delivery',
            description: 'Electronic prescriptions and medication delivery directly to your home'
          },
          {
            badge: 'Continuous Monitoring',
            description: 'Active monitoring of treatments and patient status until complete medical discharge'
          },
          {
            badge: 'Centralized Records',
            description: 'All medical information on a single platform accessible to doctors and specialists'
          },
          {
            badge: 'Online Scheduling',
            description: 'Complete system to schedule appointments, exams and procedures without phone calls'
          },
          {
            badge: 'Psychological Care',
            description: 'Emotional support and therapy for caregivers and patients, crucial during the care process'
          }
        ]
      },
      platform: {
        subtitle: 'Discover our',
        title: 'Virtual Clinic',
        description: 'An integrated health ecosystem that centralizes your medical records, connects with specialists through video consultations, manages prescriptions and medications, and allows scheduling exams and surgeries, all on a single platform accessible from any device.',
        features: [
          'Unified medical records',
          'Integration with Fonasa and Isapres',
          'Electronic prescriptions and licenses',
          'Affordable costs for everyone'
        ]
      },
      benefits: {
        title: 'Benefits for',
        titleHighlight: 'Caregivers and Patients',
        items: [
          {
            title: 'No travel required',
            description: 'Eliminates the need to leave the patient alone to go to health centers for prescriptions, medications or consultations.'
          },
          {
            title: 'Coordinated and efficient care',
            description: 'No long waits, coordination issues or multiple trips. Everything in one centralized system.'
          },
          {
            title: 'Complete treatment monitoring',
            description: 'Digital record of medications, doses and patient status accessible to the entire medical team.'
          },
          {
            title: 'Continuous support for caregivers',
            description: 'Psychological and medical care for caregivers without neglecting the patient, even after death.'
          },
          {
            title: 'Reduced waiting lists',
            description: 'Quick access to specialists and agile scheduling of exams and procedures.'
          },
          {
            title: 'Affordable costs',
            description: 'Quality care at lower prices than in-person, with free options for seniors over 70 years old.'
          }
        ]
      },
      footer: {
        description: 'Virtual clinic for seniors in Chile. Quality medical care, continuous monitoring and home medication delivery, without leaving home.',
        columns: [
          {
            title: 'Services',
            links: [
              'Medical Video Consultations',
              'Home Medication Delivery',
              'Psychological Care',
              'Treatment Monitoring'
            ]
          },
          {
            title: 'For Patients',
            links: [
              'Seniors',
              'Caregivers',
              'Appointment Scheduling',
              'Medical Records'
            ]
          },
          {
            title: 'Support',
            links: [
              'Help Center',
              'Terms of Use',
              'HIPAA Privacy',
              'Contact'
            ]
          }
        ],
        copyright: '© 2024 BocDoc. All rights reserved.',
        privacyPolicy: 'Privacy Policy',
        terms: 'Terms and Conditions'
      },
      login: {
        title: 'Welcome back',
        subtitle: 'Enter your credentials to access your account',
        emailLabel: 'Email',
        emailPlaceholder: 'your@email.com',
        passwordLabel: 'Password',
        passwordPlaceholder: '********',
        rememberMe: 'Remember me',
        forgotPassword: 'Forgot your password?',
        submitButton: 'Sign In',
        noAccount: "Don't have an account?",
        registerLink: 'Register here',
        orContinueWith: 'or continue with',
        visualTitle: 'The most',
        visualTitleHighlight: 'complete',
        visualTitleEnd: 'digital health solution in Latin America',
        visualSubtitle: 'Access medical consultations, digital pharmacy, wellness programs and much more.',
        features: [
          'Medical consultations 24/7',
          'Digital pharmacy with deliveries',
          'Personalized wellness programs',
          'Access to specialists'
        ],
        errors: {
          required: 'This field is required',
          email: 'Enter a valid email address',
          minLength: 'Password must be at least 6 characters'
        }
      },
      registro: {
        title: 'Create account',
        subtitle: 'Complete the form to start your digital health experience',
        accountType: 'Account type',
        accountTypes: {
          patient: 'Individual Patient',
          company: 'Company'
        },
        fullNameLabel: 'Full name',
        fullNamePlaceholder: 'John Doe',
        emailLabel: 'Email',
        emailPlaceholder: 'your@email.com',
        phoneLabel: 'Phone',
        phonePlaceholder: '1234567890',
        companyNameLabel: 'Company name',
        companyNamePlaceholder: 'My Company Inc.',
        passwordLabel: 'Password',
        passwordPlaceholder: 'Minimum 8 characters',
        confirmPasswordLabel: 'Confirm password',
        confirmPasswordPlaceholder: 'Repeat your password',
        termsPrefix: 'I accept the',
        termsLink: 'terms and conditions',
        termsAnd: 'and the',
        privacyLink: 'privacy policy',
        submitButton: 'Create Account',
        hasAccount: 'Already have an account?',
        loginLink: 'Sign in here',
        orRegisterWith: 'or register with',
        visualTitle: 'Join the digital health',
        visualTitleHighlight: 'revolution',
        visualTitleEnd: '',
        visualSubtitle: 'Thousands of people and companies already trust our platform to take care of their health.',
        stats: {
          users: '+50,000',
          usersLabel: 'Active users',
          companies: '+1,200',
          companiesLabel: 'Partner companies',
          satisfaction: '95%',
          satisfactionLabel: 'Satisfaction'
        },
        benefits: [
          '100% secure and encrypted data',
          '24/7 available support',
          'Certified professionals'
        ],
        errors: {
          required: 'This field is required',
          email: 'Enter a valid email address',
          minLength: 'Password must be at least 8 characters',
          pattern: 'Enter a valid phone number (10 digits)',
          passwordMismatch: 'Passwords do not match',
          termsRequired: 'You must accept the terms and conditions'
        }
      }
    }
  };

  constructor() { }

  getCurrentLanguage(): Language {
    return this.currentLanguage.value;
  }

  setLanguage(lang: Language): void {
    this.currentLanguage.next(lang);
  }

  toggleLanguage(): void {
    const newLang = this.currentLanguage.value === 'es' ? 'en' : 'es';
    this.setLanguage(newLang);
  }

  translate(key: string): any {
    const lang = this.currentLanguage.value;
    const keys = key.split('.');
    let result: any = this.translations[lang];

    for (const k of keys) {
      if (result && result[k] !== undefined) {
        result = result[k];
      } else {
        return key;
      }
    }

    return result;
  }
}
