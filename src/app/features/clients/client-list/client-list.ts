import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MockDbService } from '../../../core/services/mock-db.service';
import { RouterLink } from '@angular/router';
import { Table, TableColumn } from '../../../shared/ui/table/table';
import { Client } from '../../../core/interfaces/client.interface';

@Component({
  selector: 'app-client-list',
  imports: [FormsModule, RouterLink, Table],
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

  readonly columns: TableColumn<Client>[] = [
    { header: 'Cliente', key: 'fullName' },
    {
      header: 'Identificación',
      value: (client) => `${client.identificationType} - ${client.identification}`,
    },
    {
      header: 'Contacto',
      value: (client) => `${client.email} / ${client.phone}`,
    },
    {
      header: 'Ciudad',
      value: (client) => client.city || 'Sin ciudad',
    },
    {
      header: 'Acción',
      actions: [
        {
          label: 'Ver Detalle',
          route: (client) => ['/clients', client.id],
        },
      ],
    },
  ];

  readonly trackByClient = (client: Client) => client.id;
}
