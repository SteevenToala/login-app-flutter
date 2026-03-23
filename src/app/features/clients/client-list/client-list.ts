import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Badge } from '../../../shared/ui/badge/badge';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-client-list',
  imports: [FormsModule, Badge, RouterLink],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
})
export class ClientList {
  private db = inject(MockDbService);

  clients = this.db.clients;
  search = signal('');

  filteredClients = computed(() => {
    const searchTerm = this.search().toLowerCase().trim();

    return this.clients().filter(client => {
      if (!searchTerm) return true;

      return client.fullName.toLowerCase().includes(searchTerm)
        || client.identification.toLowerCase().includes(searchTerm)
        || client.email.toLowerCase().includes(searchTerm)
        || client.phone.toLowerCase().includes(searchTerm);
    });
  });

  idTypeLabel(idType: string): string {
    switch (idType) {
      case 'CEDULA': return 'Cédula';
      case 'RUC': return 'RUC';
      case 'PASAPORTE': return 'Pasaporte';
      default: return 'No definido';
    }
  }

  idTypeVariant(idType: string): 'default' | 'info' | 'warning' | 'success' | 'danger' {
    switch (idType) {
      case 'CEDULA': return 'info';
      case 'RUC': return 'warning';
      case 'PASAPORTE': return 'success';
      default: return 'default';
    }
  }
}
