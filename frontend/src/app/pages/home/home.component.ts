import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContactFormComponent } from '../../components/contact-form/contact-form.component';

interface Acreditacion {
  siglas: string;
  nombre: string;
  descripcion: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ContactFormComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  acredAbierta: string | null = null;

  acreditaciones: Acreditacion[] = [
    {
      siglas: 'SUDEBAN',
      nombre: 'Superintendencia de las Instituciones del Sector Bancario',
      descripcion: 'Organismo que supervisa, regula y controla los bancos e instituciones financieras del país, garantizando la estabilidad y confianza del sistema bancario venezolano.'
    },
    {
      siglas: 'SUDEBIP',
      nombre: 'Superintendencia de Bienes Públicos',
      descripcion: 'Ente adscrito al Ministerio de Economía y Finanzas que ejerce la rectoría del Sistema de Bienes Públicos: regula su adquisición, uso, administración, registro y disposición en el sector público.'
    },
    {
      siglas: 'SUDEASEG',
      nombre: 'Superintendencia de la Actividad Aseguradora',
      descripcion: 'Superintendencia que regula, supervisa y controla la actividad aseguradora y reaseguradora en Venezuela, incluyendo a los peritos evaluadores que participan en ella.'
    },
    {
      siglas: 'FOGADE',
      nombre: 'Fondo de Garantía de Depósitos y Protección Bancaria',
      descripcion: 'Fondo que protege los depósitos del público en las instituciones bancarias y actúa como mecanismo de seguridad financiera ante contingencias del sistema.'
    }
  ];
}
