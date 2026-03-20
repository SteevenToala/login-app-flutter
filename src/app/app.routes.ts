import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { CaseCreate } from './features/cases/case-create/case-create';
import { CaseList } from './features/cases/case-list/case-list';
import { authGuard } from './core/guards/auth.guard';
import { Dashboard } from './features/dashboard/dashboard/dashboard';
import { CaseDetail } from './features/cases/case-detail/case-detail';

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
                redirectTo: 'cases',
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
                component: CaseCreate
            },{
                path:'cases/:id',
                component: CaseDetail
            }
        ]
    },

    {
        path: '**',
        redirectTo: ''
    }

];
