import { Component, computed, inject, signal } from '@angular/core';
import { MockDbService } from '../../../core/services/mock-db.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CASE_STATUSES, PRIORITIES } from '../../../core/data/catalogs.data';
import { getPriorityLabel, getStatusLabel } from '../utils/case-ui.utils';
import { Table, TableColumn } from '../../../shared/ui/table/table';
import { ComplaintCase } from '../../../core/interfaces/case.interface';

@Component({
  selector: 'app-case-list',
  imports: [RouterLink, FormsModule, Table],
  templateUrl: './case-list.html',
  styleUrl: './case-list.css',
})
export class CaseList {
  db = inject(MockDbService);
  statusLabel = getStatusLabel;
  priorityLabel = getPriorityLabel;


  cases = this.db.cases;
  clients = this.db.clients;

  search = signal('');
  statusFilter = signal('');
  priorityFilter = signal('');

  statusCatalog = CASE_STATUSES;
  priorityCatalog = PRIORITIES;

  filteredCases = computed(() => {
    const searchTerm = this.search().toLowerCase().trim();
    const status = this.statusFilter();
    const priority = this.priorityFilter();
    return this.cases().filter(item => {
      const client = this.clients().find(c => c.id === item.clientId);
      const matchesSearch = !searchTerm ||
       item.caseNumber.toLowerCase().includes(searchTerm) ||
        item.title.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        client?.fullName.toLowerCase().includes(searchTerm);

        const matchesStatus = !status || String(item.statusId) === status;
        const matchesPriority = !priority || String(item.priorityId) === priority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  });

  getClientName(clientId: number): string {
    return this.clients().find(c => c.id === clientId)?.fullName || 'N/A';
  }

  getStatusName(statusId: number): string {
    return this.statusCatalog.find(item => item.id === statusId)?.name || 'No definido';
  }

  getPriorityName(priorityId: number): string {
    return this.priorityCatalog.find(item => item.id === priorityId)?.name || 'No definida';
  }

  readonly columns: TableColumn<ComplaintCase>[] = [
    { header: 'Número', key: 'caseNumber' },
    { header: 'Título', key: 'title' },
    { header: 'Cliente', value: (item) => this.getClientName(item.clientId) },
    { header: 'Prioridad', value: (item) => this.priorityLabel(item.priorityId) },
    { header: 'Estado', value: (item) => this.statusLabel(item.statusId) },
    {
      header: 'Acción',
      actions: [
        { label: 'Ver Detalle', route: (item) => ['/cases', item.id] },
        { label: 'Editar', route: (item) => ['/cases', item.id, 'edit'] },
      ],
    },
  ];

  readonly trackByCase = (item: ComplaintCase) => item.id;
}
