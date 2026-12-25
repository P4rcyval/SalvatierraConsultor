import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    NavbarComponent, 
    FooterComponent, 
    ContactFormComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';

  // TODO: reemplazar por el número real del Lcdo. Salvatierra (formato internacional sin + ni espacios)
  whatsappNumero = '584140000000';
  whatsappMensaje = 'Hola Lcdo. Salvatierra, le escribo desde su sitio web para solicitar asesoría.';

  get whatsappLink(): string {
    return `https://wa.me/${this.whatsappNumero}?text=${encodeURIComponent(this.whatsappMensaje)}`;
  }
}
