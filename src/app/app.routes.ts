import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { CaseCreate } from './features/cases/case-create/case-create';
import { CaseList } from './features/cases/case-list/case-list';
import { MainLayout } from './layout/main-layout/main-layout';
import { authGuard } from './core/guards/auth.guard';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { CaseDetail } from './features/cases/case-detail/case-detail';
import { CaseForm } from './features/cases/case-form/case-form';
import { ClientList } from './features/clients/client-list/client-list';
import { ClientCreate } from './features/clients/client-create/client-create';
import { VehicleList } from './features/vehicles/vehicle-list/vehicle-list';
import { VehicleCreate } from './features/vehicles/vehicle-create/vehicle-create';
import { ReportList } from './features/reports/report-list/report-list';

export const routes: Routes = [
    {
        path: 'login',
        component:Login
    },

    {
        path: '',
        component: MainLayout,
        canActivate:[authGuard],
        children: [
            {
                path:'',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path:'dashboard',
                component: Dashboard
            },
            {
                path:'cases',
                component: CaseList
            },
            {
                path:'cases/create',
                component: CaseForm
            },
            {
                path:'cases/:id',
                component:CaseDetail
            },
            {
                path:'cases/:id/edit',
                component:CaseForm
            },
            {
                path:'clients',
                component: ClientList
            },
            {
                path:'clients/create',
                component: ClientCreate
            },
            {
                path:'clients/:id/edit',
                component:ClientCreate
            },   
            {
                path:'vehicles',
                component: VehicleList
            },
            {
                path:'vehicles/create',
                component: VehicleCreate
            },
            {
                path:'vehicles/:id/edit',
                component:VehicleCreate
            }, 
            {
                path:'reports',
                component: ReportList
            }                       
        ]
    },

    {
        path: '**',
        redirectTo: ''
    }
];
