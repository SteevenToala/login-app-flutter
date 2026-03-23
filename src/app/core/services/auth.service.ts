import { computed, inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface SessionUser {
  id:number;
  username:string;
  fullname:string;
  role: 'ADMIN'|'SUPERVISOR'|'ASESOR'|'RECEPCION'|'GERENCIA'
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly platformId = inject(PLATFORM_ID)
  private readonly storageKey = 'user'

  user = signal<SessionUser | null>(this.readUserFromLocalStorage());
  userRole = computed(() => this.user()?.role ?? null)
  isAuthenticated = computed(() => !!this.user())

  login(username: string, password: string):boolean {
    const mockUsers: Array<SessionUser & {password: string}> = [
      {
        id:1,
        username:'admin',
        password:'123456',
        fullname:'ADMINISTRADOR',
        role:'ADMIN'
      },
      {
        id:2,
        username:'supervisor',
        password:'123456',
        fullname:'SUPERVISOR',
        role:'SUPERVISOR'
      },      
      {
        id:3,
        username:'asesor',
        password:'123456',
        fullname:'ASESOR',
        role:'ASESOR'
      },      
      {
        id:4,
        username:'recepcion',
        password:'123456',
        fullname:'RECEPCION',
        role:'RECEPCION'
      }, 
      {
        id:5,
        username:'gerencia',
        password:'123456',
        fullname:'GERENCIA',
        role:'GERENCIA'
      },           
    ]

    const found = mockUsers.find(
      u => u.username === username && u.password === password
    )

    if(!found) return false;

    const sessionUser: SessionUser = {
      id: found.id,
      username: found.username,
      fullname: found.fullname,
      role: found.role
    };

    this.user.set(sessionUser)
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, JSON.stringify(sessionUser))
    }
    return true;
  }

  logout() {
    this.user.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.storageKey);
    }
  }

  isLogged():boolean {
    return !!this.user()
  }

  private readUserFromLocalStorage():SessionUser | null
  {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }

    const raw = localStorage.getItem(this.storageKey);
    if(!raw) return null;
    try{
      return JSON.parse(raw) as SessionUser;
    } catch {
      return null
    }
  }

  hasRole(roles: string[]): boolean {
    const role = this.userRole();
    return role !== null && roles.includes(role);
  }

}