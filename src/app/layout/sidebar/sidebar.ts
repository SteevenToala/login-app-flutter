import { Component, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private auth=inject(AuthService);
  menu = [
    {
      label: 'Dashboard',
      hint: 'Resumen ejecutivo',
      route: '/dashboard',
      roles: ['ADMIN','SUPERVISOR','ASESOR','RECEPCION','GERENTE']
    },
    {
      label: 'Quejas y Reclamos',
      hint: 'Listado general',
      route: '/cases',
      roles: ['ADMIN','SUPERVISOR','ASESOR','RECEPCION']
    },
    {
      label: 'Nuevo Caso',
      hint: 'Registrar caso',
      route: '/cases/create',
      roles: ['ADMIN','SUPERVISOR','RECEPCION']
    },
    {
      label: 'Reportes',
      hint: 'Visualizar reportes',
      route: '/reports',
      roles: ['ADMIN','SUPERVISOR','GERENTE']
    }
  ];

  readonly visibleMenu = computed(() => {
    const role = this.auth.userRole();
    return this.menu.filter(item => role && item.roles.includes(role));
  });
}
