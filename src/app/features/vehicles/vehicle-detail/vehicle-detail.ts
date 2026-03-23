import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
  selector: 'app-vehicle-detail',
  imports: [RouterLink],
  templateUrl: './vehicle-detail.html',
  styleUrl: './vehicle-detail.css',
})
export class VehicleDetail {
  private route = inject(ActivatedRoute);
  private db = inject(MockDbService);

  vehicleId = Number(this.route.snapshot.paramMap.get('id'));

  vehicle = computed(() => this.db.getVehicleById(this.vehicleId));
  client = computed(() => {
    const item = this.vehicle();
    return item ? this.db.getClientById(item.clientId) : null;
  });
}
