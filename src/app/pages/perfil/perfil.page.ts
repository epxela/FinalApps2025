import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonItem, 
  IonInput, 
  IonButton,
  IonLabel,
  IonText
} from '@ionic/angular/standalone';

@Component({
  standalone: true,
  imports: [
    CommonModule, 
    ReactiveFormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonLabel,
    IonText
  ],
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss']
})
export class PerfilPage {

  private fb = inject(FormBuilder);

  perfilForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    correo: ['', [Validators.required, Validators.email]]
  });

  submit() {
    if (this.perfilForm.valid) {
      console.log('Datos del formulario:', this.perfilForm.value);
    } else {
      console.log('Formulario inválido');
      this.perfilForm.markAllAsTouched();
    }
  }

  // Métodos helper para mostrar errores
  getErrorMessage(fieldName: string): string {
    const field = this.perfilForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Este campo es requerido';
    }
    
    if (field?.hasError('minLength')) {
      return 'Debe tener al menos 2 caracteres';
    }
    
    if (field?.hasError('email')) {
      return 'Debe ser un correo electrónico válido';
    }
    
    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.perfilForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }
}
