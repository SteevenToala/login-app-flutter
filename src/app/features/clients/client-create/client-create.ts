import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Client, IdentificationType } from '../../../core/interfaces/client.interface';

@Component({
  selector: 'app-client-create',
  imports: [FormsModule],
  templateUrl: './client-create.html',
  styleUrl: './client-create.css',
})
export class ClientCreate {
  private db = inject(MockDbService);
  private router = inject(Router);

  identificationType: IdentificationType = 'CEDULA';
  identification = '';
  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  city = '';

  save(): void {
    if (!this.identification || !this.firstName || !this.lastName || !this.email || !this.phone) return;

    const fullName = `${this.firstName} ${this.lastName}`.trim();

    const newClient: Client = {
      id: Date.now(),
      identificationType: this.identificationType,
      identification: this.identification,
      firstName: this.firstName,
      lastName: this.lastName,
      fullName,
      email: this.email,
      phone: this.phone,
      city: this.city || undefined,
      createdAt: new Date().toISOString(),
    };

    this.db.clients.update(items => [...items, newClient]);
    this.router.navigate(['/clients']);
  }
}
