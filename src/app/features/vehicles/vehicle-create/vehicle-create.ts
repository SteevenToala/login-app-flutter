import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';
import { Vehicle } from '../../../core/interfaces/vehicle.interface';

@Component({
  selector: 'app-vehicle-create',
  imports: [FormsModule],
  templateUrl: './vehicle-create.html',
  styleUrl: './vehicle-create.css',
})
export class VehicleCreate {
  private db = inject(MockDbService);
  private router = inject(Router);

  plate = '';
  brand = '';
  model = '';
  year = new Date().getFullYear();
  mileage = 0;
  clientId: number | null = null;

  clients = computed(() => this.db.clients());

  save(): void {
    if (!this.plate || !this.brand || !this.model || !this.clientId) return;

    const newVehicle: Vehicle = {
      id: Date.now(),
      plate: this.plate,
      brand: this.brand,
      model: this.model,
      year: this.year,
      mileage: this.mileage,
      clientId: this.clientId,
    };

    this.db.vehicles.update(items => [...items, newVehicle]);
    this.router.navigate(['/vehicles']);
  }
}
