import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Badge } from '../../../shared/ui/badge/badge';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-vehicle-list',
  imports: [FormsModule, Badge, RouterLink],
  templateUrl: './vehicle-list.html',
  styleUrl: './vehicle-list.css',
})
export class VehicleList {
  private db = inject(MockDbService);

  vehicles = this.db.vehicles;
  clients = this.db.clients;
  search = signal('');

  filteredVehicles = computed(() => {
    const searchTerm = this.search().toLowerCase().trim();

    return this.vehicles().filter(vehicle => {
      const owner = this.clientName(vehicle.clientId).toLowerCase();
      if (!searchTerm) return true;

      return vehicle.plate.toLowerCase().includes(searchTerm)
        || vehicle.brand.toLowerCase().includes(searchTerm)
        || vehicle.model.toLowerCase().includes(searchTerm)
        || owner.includes(searchTerm);
    });
  });

  clientName(clientId: number): string {
    return this.clients().find(c => c.id === clientId)?.fullName || 'Sin cliente';
  }

  yearVariant(year: number): 'default' | 'info' | 'warning' | 'success' | 'danger' {
    const currentYear = new Date().getFullYear();

    if (year >= currentYear - 2) return 'success';
    if (year >= currentYear - 5) return 'info';
    if (year >= currentYear - 10) return 'warning';
    return 'danger';
  }
}
