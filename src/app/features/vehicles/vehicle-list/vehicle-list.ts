import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MockDbService } from '../../../core/services/mock-db.service';
import { RouterLink } from '@angular/router';
import { Table, TableColumn } from '../../../shared/ui/table/table';
import { Vehicle } from '../../../core/interfaces/vehicle.interface';

@Component({
  selector: 'app-vehicle-list',
  imports: [FormsModule, RouterLink, Table],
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

  readonly columns: TableColumn<Vehicle>[] = [
    { header: 'Placa', key: 'plate' },
    { header: 'Vehículo', value: (vehicle) => `${vehicle.brand} ${vehicle.model}` },
    { header: 'Año', value: (vehicle) => vehicle.year },
    { header: 'Cliente', value: (vehicle) => this.clientName(vehicle.clientId) },
    { header: 'Kilometraje', value: (vehicle) => `${vehicle.mileage ?? 0} km` },
    {
      header: 'Acción',
      actions: [
        {
          label: 'Ver Detalle',
          route: (vehicle) => ['/vehicles', vehicle.id],
        },
      ],
    },
  ];

  readonly trackByVehicle = (vehicle: Vehicle) => vehicle.id;
}
