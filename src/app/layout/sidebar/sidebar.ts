import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  menu = [
    {
      label: 'Dashboard',
      hint: 'Resumen ejecutivo',
      route: '/dashboard'
    },
    {
      label: 'Quejas y Reclamos',
      hint: 'Listado general',
      route: '/cases'
    },
    {
      label: 'Nuevo Caso',
      hint: 'Registrar caso',
      route: '/cases/create'
    }
  ];
}
