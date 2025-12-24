import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.scss'
})
export class RegistroComponent {
  registroForm: FormGroup;
  showPassword = false;
  showConfirmPassword = false;

  tipoUsuario = [
    { value: 'paciente', label: 'Paciente Individual' },
    { value: 'empresa', label: 'Empresa' }
  ];

  constructor(private fb: FormBuilder) {
    this.registroForm = this.fb.group({
      tipoUsuario: ['paciente', Validators.required],
      nombreCompleto: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      nombreEmpresa: [''],
      aceptaTerminos: [false, Validators.requiredTrue]
    }, {
      validators: this.passwordMatchValidator
    });

    // Agregar validación condicional para nombre de empresa
    this.registroForm.get('tipoUsuario')?.valueChanges.subscribe(tipo => {
      const nombreEmpresaControl = this.registroForm.get('nombreEmpresa');
      if (tipo === 'empresa') {
        nombreEmpresaControl?.setValidators([Validators.required]);
      } else {
        nombreEmpresaControl?.clearValidators();
      }
      nombreEmpresaControl?.updateValueAndValidity();
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }
    return null;
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(): void {
    if (this.registroForm.valid) {
      console.log('Registro form submitted:', this.registroForm.value);
      // Aquí iría la lógica de registro
    } else {
      // Marcar todos los campos como touched para mostrar errores
      Object.keys(this.registroForm.controls).forEach(key => {
        this.registroForm.get(key)?.markAsTouched();
      });
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.registroForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (field?.hasError('email')) {
      return 'Ingresa un correo electrónico válido';
    }
    if (field?.hasError('minlength')) {
      return 'La contraseña debe tener al menos 8 caracteres';
    }
    if (field?.hasError('pattern')) {
      return 'Ingresa un número de teléfono válido (10 dígitos)';
    }
    if (field?.hasError('passwordMismatch')) {
      return 'Las contraseñas no coinciden';
    }
    return '';
  }
}
