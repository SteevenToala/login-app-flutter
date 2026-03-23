import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MockDbService } from '../../../core/services/mock-db.service';

@Component({
  selector: 'app-client-detail',
  imports: [RouterLink],
  templateUrl: './client-detail.html',
  styleUrl: './client-detail.css',
})
export class ClientDetail {
  private route = inject(ActivatedRoute);
  private db = inject(MockDbService);

  clientId = Number(this.route.snapshot.paramMap.get('id'));

  client = computed(() => this.db.getClientById(this.clientId));
  vehicles = computed(() => this.db.vehicles().filter(v => v.clientId === this.clientId));
}
